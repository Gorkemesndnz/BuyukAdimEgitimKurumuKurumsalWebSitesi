import {readFileSync} from 'node:fs'
import {spawnSync} from 'node:child_process'

const allowedPublicVariables = new Set([
  'NEXT_PUBLIC_SITE_URL',
  'NEXT_PUBLIC_SANITY_PROJECT_ID',
  'NEXT_PUBLIC_SANITY_DATASET',
  'NEXT_PUBLIC_SANITY_API_VERSION',
  'NEXT_PUBLIC_TURNSTILE_SITE_KEY',
  'NEXT_PUBLIC_E2E_TEST_MODE',
])
const sensitiveName = /(TOKEN|SECRET|PASSWORD|PRIVATE|ACCESS_KEY|API_KEY)/
const tracked = spawnSync('git', ['ls-files', '-z'], {encoding: 'utf8'})

if (tracked.status !== 0) {
  console.error('İzlenen dosyalar okunamadı.')
  process.exit(1)
}

const violations = []
for (const file of tracked.stdout.split('\0').filter(Boolean)) {
  let content = ''
  try {
    content = readFileSync(file, 'utf8')
  } catch {
    continue
  }

  for (const match of content.matchAll(/\bNEXT_PUBLIC_[A-Z0-9_]+\b/g)) {
    const name = match[0]
    if (sensitiveName.test(name) && !allowedPublicVariables.has(name)) violations.push(`${file}: ${name}`)
  }
}

if (violations.length) {
  console.error('Gizli olabilecek ortam değişkenleri NEXT_PUBLIC_ önekiyle kullanılamaz:')
  for (const violation of violations) console.error(`- ${violation}`)
  process.exit(1)
}

console.log('Public ortam değişkeni kontrolü başarılı.')
