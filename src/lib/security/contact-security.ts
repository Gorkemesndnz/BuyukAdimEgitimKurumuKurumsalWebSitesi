import 'server-only'

import type {NextRequest} from 'next/server'

const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
export const WEB3FORMS_SUBMIT_URL = 'https://api.web3forms.com/submit'

type TurnstileResponse = {
  success?: boolean
  hostname?: string
  action?: string
  'error-codes'?: string[]
}

export function isContactFormConfigured() {
  return Boolean(
    process.env.WEB3FORMS_ACCESS_KEY
      && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
      && process.env.TURNSTILE_SECRET_KEY,
  )
}

export function getClientIp(request: NextRequest) {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return forwarded || request.headers.get('x-real-ip')?.trim() || 'unknown'
}

export async function verifyTurnstileToken({
  request,
  token,
  submissionId,
}: {
  request: NextRequest
  token: string
  submissionId: string
}) {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return {ok: false as const, reason: 'unavailable'}

  try {
    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application/json', Accept: 'application/json'},
      body: JSON.stringify({secret, response: token, remoteip: getClientIp(request), idempotency_key: submissionId}),
      cache: 'no-store',
      signal: AbortSignal.timeout(5_000),
    })
    if (!response.ok) return {ok: false as const, reason: 'unavailable'}
    const result = await response.json() as TurnstileResponse
    const expectedHostname = request.nextUrl.hostname.toLowerCase()
    if (!result.success || result.action !== 'contact-form' || result.hostname?.toLowerCase() !== expectedHostname) {
      return {ok: false as const, reason: 'rejected'}
    }
    return {ok: true as const}
  } catch {
    return {ok: false as const, reason: 'unavailable'}
  }
}
