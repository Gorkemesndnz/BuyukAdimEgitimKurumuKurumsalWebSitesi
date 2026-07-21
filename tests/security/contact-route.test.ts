import {NextRequest} from 'next/server'
import {beforeEach, describe, expect, it, vi} from 'vitest'

const security = vi.hoisted(() => ({
  acquireSubmission: vi.fn(),
  checkContactRateLimits: vi.fn(),
  markSubmissionSent: vi.fn(),
  releaseSubmission: vi.fn(),
  verifyTurnstileToken: vi.fn(),
  writeSecurityLog: vi.fn(),
}))

vi.mock('@/lib/security/contact-security', () => ({
  ...security,
  WEB3FORMS_SUBMIT_URL: 'https://api.web3forms.com/submit',
}))
vi.mock('@/lib/security/security-log', () => ({writeSecurityLog: security.writeSecurityLog}))
vi.mock('@/sanity/lib/page-content', () => ({
  getFreshContactPageContent: vi.fn().mockResolvedValue({
    callTimeOptions: ['10:00 - 11:00'],
    topicOptions: ['Bilgi talebi'],
    emailSubject: 'İletişim formu',
  }),
}))
vi.mock('@/sanity/lib/settings', () => ({
  getFreshSiteSettings: vi.fn().mockResolvedValue({name: 'Büyük Adım'}),
}))

import {POST} from '@/app/api/contact/route'

const payload = {
  fullName: 'Ayşe Demir',
  email: 'ayse@example.com',
  phone: '+90 538 040 84 20',
  callTime: '10:00 - 11:00',
  topic: 'Bilgi talebi',
  message: 'Bilgi almak istiyorum.',
  privacyNoticeAcknowledged: true,
  website: '',
  turnstileToken: 'valid-test-token',
  submissionId: '2f747f53-9fa8-4eac-81fb-756ec3b96f12',
}

function request(body: unknown = payload, headers: Record<string, string> = {}) {
  return new NextRequest('https://buyukadimrehabilitasyon.com/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: 'https://buyukadimrehabilitasyon.com',
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

describe('POST /api/contact', () => {
  beforeEach(() => {
    vi.stubEnv('WEB3FORMS_ACCESS_KEY', 'test-only-provider-key')
    security.checkContactRateLimits.mockResolvedValue({ok: true, resources: {redis: {}}, identity: 'hashed-identity'})
    security.verifyTurnstileToken.mockResolvedValue({ok: true})
    security.acquireSubmission.mockResolvedValue({ok: true, key: 'contact:submission:test'})
    security.markSubmissionSent.mockResolvedValue(undefined)
    security.releaseSubmission.mockResolvedValue(undefined)
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({success: true}), {
      status: 200,
      headers: {'Content-Type': 'application/json'},
    })))
  })

  it('içerik türü, origin, sıkıştırılmış ve büyük gövdeleri sağlayıcıdan önce reddeder', async () => {
    expect((await POST(request(payload, {'Content-Type': 'text/plain'}))).status).toBe(415)
    expect((await POST(request(payload, {Origin: 'https://evil.example'}))).status).toBe(403)
    expect((await POST(request(payload, {'Content-Encoding': 'gzip'}))).status).toBe(415)
    expect((await POST(request('x'.repeat(16_385)))).status).toBe(413)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('strict Zod doğrulamasıyla fazladan alanları reddeder', async () => {
    const response = await POST(request({...payload, admin: true}))
    expect(response.status).toBe(400)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('hız sınırında Retry-After, güvenlik kesintisinde 503 döndürür', async () => {
    security.checkContactRateLimits.mockResolvedValueOnce({ok: false, reason: 'limited', identity: 'hash', retryAfter: 90})
    const limited = await POST(request())
    expect(limited.status).toBe(429)
    expect(limited.headers.get('Retry-After')).toBe('90')

    security.checkContactRateLimits.mockResolvedValueOnce({ok: false, reason: 'unavailable'})
    expect((await POST(request())).status).toBe(503)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('Turnstile reddini sağlayıcıya iletmez', async () => {
    security.verifyTurnstileToken.mockResolvedValueOnce({ok: false, reason: 'rejected'})
    const response = await POST(request())
    expect(response.status).toBe(400)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('aynı submissionId için ikinci sağlayıcı çağrısını engeller', async () => {
    security.acquireSubmission
      .mockResolvedValueOnce({ok: true, key: 'contact:submission:test'})
      .mockResolvedValueOnce({ok: false, alreadySent: true, key: 'contact:submission:test'})

    const first = await POST(request())
    const duplicate = await POST(request())
    expect(first.status).toBe(200)
    expect(duplicate.status).toBe(200)
    expect(fetch).toHaveBeenCalledTimes(1)
    expect(fetch).toHaveBeenCalledWith('https://api.web3forms.com/submit', expect.any(Object))
  })

  it('sağlayıcı timeout ayrıntısını kullanıcıya sızdırmadan kilidi bırakır', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new DOMException('timeout-details', 'AbortError')))
    const response = await POST(request())
    expect(response.status).toBe(502)
    expect(await response.json()).toEqual({message: 'Talebiniz gönderilemedi. Lütfen tekrar deneyin.'})
    expect(security.releaseSubmission).toHaveBeenCalledOnce()
    expect(security.writeSecurityLog).toHaveBeenCalledWith(expect.objectContaining({event: 'provider_timeout'}))
  })

  it('sağlayıcı kabulünden sonra son Redis işareti yazılamasa da tekrar göndermeyi teşvik etmez', async () => {
    security.markSubmissionSent.mockRejectedValueOnce(new Error('redis unavailable'))
    const response = await POST(request())
    expect(response.status).toBe(200)
    expect(security.releaseSubmission).not.toHaveBeenCalled()
    expect(security.writeSecurityLog).toHaveBeenCalledWith(expect.objectContaining({reason: 'idempotency-finalize'}))
  })
})
