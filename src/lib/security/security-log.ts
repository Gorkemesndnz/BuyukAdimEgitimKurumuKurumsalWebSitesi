import 'server-only'

export type SecurityEvent =
  | 'turnstile_rejected'
  | 'provider_timeout'
  | 'provider_rejected'
  | 'contact_sent'
  | 'contact_security_unavailable'
  | 'contact_unhandled_error'

type SecurityLogEntry = {
  event: SecurityEvent
  requestId: string
  status: number
  durationMs: number
  reason?: string
}

export function writeSecurityLog(entry: SecurityLogEntry) {
  const payload = JSON.stringify({scope: 'contact-security', ...entry})
  if (entry.status >= 500) console.error(payload)
  else if (entry.status >= 400) console.warn(payload)
  else console.info(payload)
}
