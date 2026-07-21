import {describe, expect, it} from 'vitest'
import {contactPayloadSchema} from '@/lib/security/contact-payload'

const validPayload = {
  fullName: 'Ayşe Demir',
  email: 'ayse@example.com',
  phone: '+90 538 040 84 20',
  callTime: '10:00 - 11:00',
  topic: 'Bilgi talebi',
  message: 'Detaylı bilgi almak istiyorum.',
  privacyNoticeAcknowledged: true,
  website: '',
  turnstileToken: 'valid-test-token',
  submissionId: crypto.randomUUID(),
}

describe('contactPayloadSchema', () => {
  it('geçerli payloadı kabul eder ve görünmez kontrol karakterlerini temizler', () => {
    const result = contactPayloadSchema.parse({...validPayload, message: 'Merhaba\u202e   dünya'})
    expect(result.message).toBe('Merhaba dünya')
  })

  it('fazladan alanları ve yanlış tipleri reddeder', () => {
    expect(contactPayloadSchema.safeParse({...validPayload, admin: true}).success).toBe(false)
    expect(contactPayloadSchema.safeParse({...validPayload, fullName: {value: 'Ayşe Demir'}}).success).toBe(false)
  })

  it('uzun metni, geçersiz kimliği ve eksik güvenlik tokenını reddeder', () => {
    expect(contactPayloadSchema.safeParse({...validPayload, message: 'x'.repeat(1201)}).success).toBe(false)
    expect(contactPayloadSchema.safeParse({...validPayload, submissionId: 'not-a-uuid'}).success).toBe(false)
    expect(contactPayloadSchema.safeParse({...validPayload, turnstileToken: ''}).success).toBe(false)
  })
})
