import {NextResponse, type NextRequest} from 'next/server'
import {formatTurkishMobile, type ContactFormValues, validateContactForm} from '@/lib/contact-validation'
import {contactPayloadSchema} from '@/lib/security/contact-payload'
import {
  acquireSubmission,
  checkContactRateLimits,
  markSubmissionSent,
  releaseSubmission,
  verifyTurnstileToken,
  WEB3FORMS_SUBMIT_URL,
} from '@/lib/security/contact-security'
import {writeSecurityLog} from '@/lib/security/security-log'
import {getFreshContactPageContent} from '@/sanity/lib/page-content'
import {getFreshSiteSettings} from '@/sanity/lib/settings'

const MAX_BODY_BYTES = 16_384

function jsonResponse(body: Record<string, unknown>, status: number, requestId: string, headers?: HeadersInit) {
  return NextResponse.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store, max-age=0',
      'X-Request-ID': requestId,
      ...headers,
    },
  })
}

function elapsed(startedAt: number) {
  return Math.max(0, Date.now() - startedAt)
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

async function readLimitedBody(request: NextRequest) {
  if (!request.body) return {ok: true as const, body: ''}

  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let totalBytes = 0

  while (true) {
    const {done, value} = await reader.read()
    if (done) break
    totalBytes += value.byteLength
    if (totalBytes > MAX_BODY_BYTES) {
      await reader.cancel().catch(() => undefined)
      return {ok: false as const, reason: 'too-large' as const}
    }
    chunks.push(value)
  }

  const bytes = new Uint8Array(totalBytes)
  let offset = 0
  for (const chunk of chunks) {
    bytes.set(chunk, offset)
    offset += chunk.byteLength
  }

  try {
    return {ok: true as const, body: new TextDecoder('utf-8', {fatal: true}).decode(bytes)}
  } catch {
    return {ok: false as const, reason: 'invalid-encoding' as const}
  }
}

export async function POST(request: NextRequest) {
  const requestId = crypto.randomUUID()
  const startedAt = Date.now()
  let identity: string | undefined

  try {
    if (request.headers.get('content-type')?.split(';', 1)[0]?.trim().toLowerCase() !== 'application/json') {
      return jsonResponse({message: 'Geçersiz istek.'}, 415, requestId)
    }
    const contentEncoding = request.headers.get('content-encoding')?.trim().toLowerCase()
    if (contentEncoding && contentEncoding !== 'identity') {
      return jsonResponse({message: 'Geçersiz istek.'}, 415, requestId)
    }

    const origin = request.headers.get('origin')
    const fetchSite = request.headers.get('sec-fetch-site')
    if ((origin && origin !== request.nextUrl.origin) || fetchSite === 'cross-site') {
      return jsonResponse({message: 'Geçersiz istek kaynağı.'}, 403, requestId)
    }

    const declaredLength = Number(request.headers.get('content-length') ?? 0)
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      return jsonResponse({message: 'İstek çok büyük.'}, 413, requestId)
    }

    const bodyResult = await readLimitedBody(request)
    if (!bodyResult.ok && bodyResult.reason === 'too-large') {
      return jsonResponse({message: 'İstek çok büyük.'}, 413, requestId)
    }
    if (!bodyResult.ok) return jsonResponse({message: 'Form verisi okunamadı.'}, 400, requestId)
    const rawBody = bodyResult.body

    let rawPayload: unknown
    try {
      rawPayload = JSON.parse(rawBody)
    } catch {
      return jsonResponse({message: 'Form verisi okunamadı.'}, 400, requestId)
    }

    if (isRecord(rawPayload) && typeof rawPayload.website === 'string' && rawPayload.website.trim()) {
      return jsonResponse({success: true}, 200, requestId)
    }

    const parsed = contactPayloadSchema.safeParse(rawPayload)
    if (!parsed.success) {
      return jsonResponse({message: 'Lütfen form alanlarını kontrol edin.'}, 400, requestId)
    }
    const payload = parsed.data

    const rateLimit = await checkContactRateLimits(request)
    identity = rateLimit.identity?.slice(0, 24)
    if (!rateLimit.ok) {
      if (rateLimit.reason === 'limited') {
        writeSecurityLog({event: 'contact_rate_limited', requestId, status: 429, durationMs: elapsed(startedAt), identity})
        return jsonResponse(
          {message: 'Çok fazla istek gönderildi. Lütfen daha sonra tekrar deneyin.'},
          429,
          requestId,
          {'Retry-After': String(rateLimit.retryAfter || 60)},
        )
      }
      writeSecurityLog({event: 'contact_security_unavailable', requestId, status: 503, durationMs: elapsed(startedAt), identity, reason: 'rate-limit'})
      return jsonResponse({message: 'Form şu anda kullanılamıyor. Lütfen telefon veya WhatsApp üzerinden bize ulaşın.'}, 503, requestId)
    }

    const turnstile = await verifyTurnstileToken({request, token: payload.turnstileToken, submissionId: payload.submissionId})
    if (!turnstile.ok) {
      const unavailable = turnstile.reason === 'unavailable'
      writeSecurityLog({
        event: unavailable ? 'contact_security_unavailable' : 'turnstile_rejected',
        requestId,
        status: unavailable ? 503 : 400,
        durationMs: elapsed(startedAt),
        identity,
        reason: unavailable ? 'turnstile' : 'verification',
      })
      return jsonResponse(
        {message: unavailable ? 'Güvenlik doğrulaması şu anda kullanılamıyor.' : 'Güvenlik doğrulaması başarısız oldu. Lütfen tekrar deneyin.'},
        unavailable ? 503 : 400,
        requestId,
      )
    }

    const values: ContactFormValues = {
      fullName: payload.fullName,
      email: payload.email,
      phone: payload.phone,
      callTime: payload.callTime,
      topic: payload.topic,
      privacyNoticeAcknowledged: payload.privacyNoticeAcknowledged,
    }
    const [contactPage, siteSettings] = await Promise.all([getFreshContactPageContent(), getFreshSiteSettings()])
    const validationErrors = validateContactForm(values, {callTimes: contactPage.callTimeOptions, topics: contactPage.topicOptions})
    if (Object.keys(validationErrors).length > 0) {
      return jsonResponse({message: 'Lütfen form alanlarını kontrol edin.'}, 400, requestId)
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY
    if (!accessKey) {
      writeSecurityLog({event: 'contact_security_unavailable', requestId, status: 503, durationMs: elapsed(startedAt), identity, reason: 'provider-config'})
      return jsonResponse({message: 'Form şu anda kullanılamıyor.'}, 503, requestId)
    }

    let submission: Awaited<ReturnType<typeof acquireSubmission>>
    try {
      submission = await acquireSubmission(rateLimit.resources, payload.submissionId)
    } catch {
      writeSecurityLog({event: 'contact_security_unavailable', requestId, status: 503, durationMs: elapsed(startedAt), identity, reason: 'idempotency'})
      return jsonResponse({message: 'Form şu anda kullanılamıyor.'}, 503, requestId)
    }

    if (!submission.ok) {
      writeSecurityLog({event: 'duplicate_submission', requestId, status: submission.alreadySent ? 200 : 409, durationMs: elapsed(startedAt), identity})
      return submission.alreadySent
        ? jsonResponse({success: true}, 200, requestId)
        : jsonResponse({message: 'Talebiniz işleniyor. Lütfen tekrar göndermeyin.'}, 409, requestId)
    }

    try {
      const response = await fetch(WEB3FORMS_SUBMIT_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify({
          access_key: accessKey,
          subject: contactPage.emailSubject,
          from_name: `${siteSettings.name} Web Sitesi`,
          email: values.email || undefined,
          'Ad Soyad': values.fullName,
          Telefon: formatTurkishMobile(values.phone),
          'Aranma Saati': values.callTime,
          Konu: values.topic,
          Mesaj: payload.message || 'Belirtilmedi',
        }),
        cache: 'no-store',
        signal: AbortSignal.timeout(8_000),
      })
      const result = await response.json().catch(() => null) as {success?: boolean} | null
      if (!response.ok || !result?.success) {
        await releaseSubmission(rateLimit.resources, submission.key).catch(() => undefined)
        writeSecurityLog({event: 'provider_rejected', requestId, status: 502, durationMs: elapsed(startedAt), identity, reason: `http-${response.status}`})
        return jsonResponse({message: 'Talebiniz gönderilemedi. Lütfen tekrar deneyin.'}, 502, requestId)
      }

      // Sağlayıcı isteği kabul ettikten sonra kullanıcıya başarısız yanıt dönmek,
      // tekrar denemede aynı e-postanın ikinci kez gönderilmesine yol açabilir.
      // Son durum kaydı yazılamasa bile sağlayıcı sonucunu başarı kabul ediyoruz.
      await markSubmissionSent(rateLimit.resources, submission.key).catch(() => {
        writeSecurityLog({
          event: 'contact_security_unavailable',
          requestId,
          status: 200,
          durationMs: elapsed(startedAt),
          identity,
          reason: 'idempotency-finalize',
        })
      })
      writeSecurityLog({event: 'contact_sent', requestId, status: 200, durationMs: elapsed(startedAt), identity})
      return jsonResponse({success: true}, 200, requestId)
    } catch (error) {
      await releaseSubmission(rateLimit.resources, submission.key).catch(() => undefined)
      const timedOut = error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError')
      writeSecurityLog({event: timedOut ? 'provider_timeout' : 'provider_rejected', requestId, status: 502, durationMs: elapsed(startedAt), identity, reason: timedOut ? 'timeout' : 'network'})
      return jsonResponse({message: 'Talebiniz gönderilemedi. Lütfen tekrar deneyin.'}, 502, requestId)
    }
  } catch {
    writeSecurityLog({event: 'contact_unhandled_error', requestId, status: 500, durationMs: elapsed(startedAt), identity})
    return jsonResponse({message: 'Beklenmeyen bir sorun oluştu. Lütfen daha sonra tekrar deneyin.'}, 500, requestId)
  }
}
