import 'server-only'

import {createHmac} from 'node:crypto'
import {Ratelimit} from '@upstash/ratelimit'
import {Redis} from '@upstash/redis'
import type {NextRequest} from 'next/server'

const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
export const WEB3FORMS_SUBMIT_URL = 'https://api.web3forms.com/submit'

type ContactSecurityResources = {
  redis: Redis
  perQuarterHour: Ratelimit
  perDay: Ratelimit
  globalPerHour: Ratelimit
  hashSecret: string
}

type RateLimitResult =
  | {ok: true; resources: ContactSecurityResources; identity: string}
  | {ok: false; reason: 'unavailable' | 'limited'; identity?: string; retryAfter?: number}

type TurnstileResponse = {
  success?: boolean
  hostname?: string
  action?: string
  'error-codes'?: string[]
}

let cachedResources: ContactSecurityResources | null | undefined

export function isContactFormConfigured() {
  const hashSecret = process.env.CONTACT_RATE_LIMIT_HASH_SECRET || ''
  return Boolean(
    process.env.WEB3FORMS_ACCESS_KEY
      && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
      && process.env.TURNSTILE_SECRET_KEY
      && process.env.UPSTASH_REDIS_REST_URL
      && process.env.UPSTASH_REDIS_REST_TOKEN
      && hashSecret.length >= 32,
  )
}

function getResources(): ContactSecurityResources | null {
  if (cachedResources !== undefined) return cachedResources
  if (!isContactFormConfigured()) {
    cachedResources = null
    return cachedResources
  }

  const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL!,
    token: process.env.UPSTASH_REDIS_REST_TOKEN!,
  })
  const common = {redis, timeout: 2_500, analytics: false}
  cachedResources = {
    redis,
    hashSecret: process.env.CONTACT_RATE_LIMIT_HASH_SECRET!,
    perQuarterHour: new Ratelimit({...common, prefix: 'contact:ip:15m', limiter: Ratelimit.slidingWindow(5, '15 m')}),
    perDay: new Ratelimit({...common, prefix: 'contact:ip:day', limiter: Ratelimit.slidingWindow(20, '1 d')}),
    globalPerHour: new Ratelimit({...common, prefix: 'contact:global:hour', limiter: Ratelimit.fixedWindow(100, '1 h')}),
  }
  return cachedResources
}

export function getClientIp(request: NextRequest) {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  return forwarded || request.headers.get('x-real-ip')?.trim() || 'unknown'
}

function hashIdentifier(value: string, secret: string) {
  return createHmac('sha256', secret).update(value).digest('hex')
}

export async function checkContactRateLimits(request: NextRequest): Promise<RateLimitResult> {
  const resources = getResources()
  if (!resources) return {ok: false, reason: 'unavailable'}

  const identity = hashIdentifier(getClientIp(request), resources.hashSecret)
  try {
    const results = await Promise.all([
      resources.perQuarterHour.limit(identity),
      resources.perDay.limit(identity),
      resources.globalPerHour.limit('all'),
    ])
    if (results.some((result) => result.reason === 'timeout')) return {ok: false, reason: 'unavailable', identity}
    const blocked = results.filter((result) => !result.success)
    if (blocked.length) {
      const reset = Math.max(...blocked.map((result) => result.reset))
      return {ok: false, reason: 'limited', identity, retryAfter: Math.max(1, Math.ceil((reset - Date.now()) / 1000))}
    }
    return {ok: true, resources, identity}
  } catch {
    return {ok: false, reason: 'unavailable', identity}
  }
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

export async function acquireSubmission(resources: ContactSecurityResources, submissionId: string) {
  const key = `contact:submission:${submissionId}`
  const acquired = await resources.redis.set(key, 'processing', {nx: true, ex: 60})
  if (acquired) return {ok: true as const, key}
  const state = await resources.redis.get<string>(key)
  return {ok: false as const, alreadySent: state === 'sent', key}
}

export async function markSubmissionSent(resources: ContactSecurityResources, key: string) {
  await resources.redis.set(key, 'sent', {xx: true, ex: 86_400})
}

export async function releaseSubmission(resources: ContactSecurityResources, key: string) {
  await resources.redis.del(key)
}
