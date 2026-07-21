import {stegaClean} from '@sanity/client/stega'

export type SafeUrlKind = 'internal' | 'https' | 'tel' | 'mailto'

type SafeUrlOptions = {
  allow?: readonly SafeUrlKind[]
}

const DEFAULT_ALLOWED_KINDS: readonly SafeUrlKind[] = ['internal', 'https']
const SAFE_ORIGIN = 'https://internal.invalid'
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function cleanUrl(value: unknown) {
  if (typeof value !== 'string') return ''
  return stegaClean(value).trim()
}

function hasUnsafeCharacters(value: string) {
  return /[\u0000-\u001f\u007f\\\u202a-\u202e\u2066-\u2069]/.test(value)
}

function resolveInternalUrl(value: string) {
  if (value.startsWith('#')) {
    return /^#[A-Za-z0-9_-]+$/.test(value) ? value : null
  }
  if (!value.startsWith('/') || value.startsWith('//') || hasUnsafeCharacters(value)) return null

  try {
    const parsed = new URL(value, SAFE_ORIGIN)
    return parsed.origin === SAFE_ORIGIN ? `${parsed.pathname}${parsed.search}${parsed.hash}` : null
  } catch {
    return null
  }
}

function resolveHttpsUrl(value: string) {
  if (hasUnsafeCharacters(value)) return null
  try {
    const parsed = new URL(value)
    if (parsed.protocol !== 'https:' || parsed.username || parsed.password) return null
    return parsed.toString()
  } catch {
    return null
  }
}

function resolveTelephoneUrl(value: string) {
  return /^tel:\+[1-9]\d{7,14}$/.test(value) ? value : null
}

function resolveEmailUrl(value: string) {
  if (!value.startsWith('mailto:') || value.includes('?') || hasUnsafeCharacters(value)) return null
  const email = value.slice('mailto:'.length)
  return emailPattern.test(email) ? `mailto:${email}` : null
}

export function resolveSafeUrl(value: unknown, options: SafeUrlOptions = {}): string | null {
  const cleaned = cleanUrl(value)
  if (!cleaned) return null
  const allowed = new Set(options.allow || DEFAULT_ALLOWED_KINDS)

  if (allowed.has('internal')) {
    const internal = resolveInternalUrl(cleaned)
    if (internal) return internal
  }
  if (allowed.has('https')) {
    const https = resolveHttpsUrl(cleaned)
    if (https) return https
  }
  if (allowed.has('tel')) {
    const telephone = resolveTelephoneUrl(cleaned)
    if (telephone) return telephone
  }
  if (allowed.has('mailto')) {
    const email = resolveEmailUrl(cleaned)
    if (email) return email
  }
  return null
}

export function isSafeContentLink(value: unknown) {
  return Boolean(resolveSafeUrl(value, {allow: ['internal', 'https']}))
}
