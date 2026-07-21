import {describe, expect, it} from 'vitest'
import {resolveSafeUrl} from '@/lib/safe-url'

describe('resolveSafeUrl', () => {
  it('güvenli site içi ve HTTPS bağlantılarını kabul eder', () => {
    expect(resolveSafeUrl('/iletisim?konu=bilgi#form')).toBe('/iletisim?konu=bilgi#form')
    expect(resolveSafeUrl('#ilk-adimlar')).toBe('#ilk-adimlar')
    expect(resolveSafeUrl('https://example.com/path')).toBe('https://example.com/path')
  })

  it.each([
    'javascript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'file:///etc/passwd',
    '//evil.example/path',
    '/\\evil.example/path',
    'http://example.com',
    'https://user:password@example.com',
    'https://example.com/\u202eevil',
  ])('tehlikeli bağlantıyı reddeder: %s', (value) => {
    expect(resolveSafeUrl(value)).toBeNull()
  })

  it('telefon ve e-posta şemalarını yalnız açıkça izin verildiğinde kabul eder', () => {
    expect(resolveSafeUrl('tel:+903581234567', {allow: ['tel']})).toBe('tel:+903581234567')
    expect(resolveSafeUrl('mailto:bilgi@example.com', {allow: ['mailto']})).toBe('mailto:bilgi@example.com')
    expect(resolveSafeUrl('tel:+903581234567')).toBeNull()
    expect(resolveSafeUrl('mailto:bilgi@example.com?subject=test', {allow: ['mailto']})).toBeNull()
  })
})
