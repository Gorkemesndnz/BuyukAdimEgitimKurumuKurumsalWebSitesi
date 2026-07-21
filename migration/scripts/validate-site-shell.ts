import {getCliClient} from 'sanity/cli'
import {THEME_PRESETS, type ThemePreset} from '../../src/lib/theme-presets'

const client = getCliClient({apiVersion: '2026-07-21'})

type Result = {
  siteSettings: number
  navigationSettings: number
  footerSettings: number
  themePreset?: string
  items: Array<{label?: string; linkType?: string; externalUrl?: string; internalPage?: string; placements?: string[]; status?: string}>
  headerShortcuts: Array<{type?: string; status?: string}>
  mobileQuickActions: Array<{type?: string; status?: string}>
  footerContactItems: string[]
  primaryLogo: {ref?: string; url?: string; alt?: string} | null
  inverseLogo: {ref?: string; url?: string; alt?: string} | null
  brandIcon: {ref?: string; url?: string; alt?: string} | null
}

function luminance(hex: string) {
  const values = [1, 3, 5].map((index) => Number.parseInt(hex.slice(index, index + 2), 16) / 255)
    .map((value) => value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4))
  return 0.2126 * values[0] + 0.7152 * values[1] + 0.0722 * values[2]
}

function contrast(first: string, second: string) {
  const left = luminance(first)
  const right = luminance(second)
  return (Math.max(left, right) + 0.05) / (Math.min(left, right) + 0.05)
}

async function main() {
  const result = await client.fetch<Result>(`{
    "siteSettings": count(*[_id == "siteSettings"]),
    "navigationSettings": count(*[_id == "navigationSettings"]),
    "footerSettings": count(*[_id == "footerSettings"]),
    "themePreset": *[_id == "siteSettings"][0].themePreset,
    "items": coalesce(*[_id == "navigationSettings"][0].items[]{label, linkType, externalUrl, internalPage, placements, status}, []),
    "headerShortcuts": coalesce(*[_id == "navigationSettings"][0].headerShortcuts[]{type, status}, []),
    "mobileQuickActions": coalesce(*[_id == "navigationSettings"][0].mobileQuickActions[]{type, status}, []),
    "footerContactItems": coalesce(*[_id == "footerSettings"][0].contactItems, []),
    "primaryLogo": *[_id == "siteSettings"][0].primaryLogo{"ref": asset._ref, "url": asset->url, alt},
    "inverseLogo": *[_id == "siteSettings"][0].inverseLogo{"ref": asset._ref, "url": asset->url, alt},
    "brandIcon": *[_id == "siteSettings"][0].brandIcon{"ref": asset._ref, "url": asset->url, alt}
  }`)
  const failures: string[] = []
  if ([result.siteSettings, result.navigationSettings, result.footerSettings].some((count) => count !== 1)) failures.push('Site kabuğu singleton belgelerinden biri eksik veya yinelenmiş.')
  if (!result.themePreset || !(result.themePreset in THEME_PRESETS)) failures.push(`Geçersiz tema: ${result.themePreset || 'boş'}`)
  const activeHeader = result.items.filter((item) => item.status !== 'hidden' && item.placements?.includes('header'))
  if (activeHeader.length !== 6) failures.push(`Başlangıç üst menüsü 6 yerine ${activeHeader.length} aktif bağlantı içeriyor.`)
  const legalPages = new Set(result.items.filter((item) => item.status !== 'hidden' && item.placements?.includes('footerLegal')).map((item) => item.internalPage))
  if (!legalPages.has('privacy') || !legalPages.has('cookies')) failures.push('KVKK veya Çerez Politikası footer yasal bağlantılarında eksik.')
  const invalidExternal = result.items.filter((item) => item.status !== 'hidden' && item.linkType === 'external' && !item.externalUrl?.startsWith('https://'))
  if (invalidExternal.length) failures.push('HTTPS olmayan aktif harici bağlantı var.')
  for (const [name, actions] of [['header', result.headerShortcuts], ['mobile', result.mobileQuickActions]] as const) {
    const activeTypes = actions.filter((action) => action.status !== 'hidden').map((action) => action.type).filter(Boolean)
    if (new Set(activeTypes).size !== activeTypes.length) failures.push(`${name} aksiyonlarında yinelenen tür var.`)
  }
  if (!result.footerContactItems.length || new Set(result.footerContactItems).size !== result.footerContactItems.length) failures.push('Footer iletişim sırası boş veya yinelenen değer içeriyor.')
  for (const [name, image] of [['primaryLogo', result.primaryLogo], ['inverseLogo', result.inverseLogo], ['brandIcon', result.brandIcon]] as const) {
    if (!image?.ref || !image.url || !image.alt) failures.push(`${name} is missing its asset reference, CDN URL, or alternative text.`)
  }
  const themeContrasts = Object.entries(THEME_PRESETS).map(([id, theme]) => ({id, brandOnWhite: contrast(theme.brand, '#ffffff'), inkOnBackground: contrast(theme.ink, theme.backgroundColor), accentOnWhite: contrast(theme.accent, '#ffffff')}))
  for (const theme of themeContrasts) {
    if (theme.brandOnWhite < 4.5 || theme.inkOnBackground < 4.5 || theme.accentOnWhite < 4.5) failures.push(`${theme.id as ThemePreset} teması AA metin kontrastını karşılamıyor.`)
  }
  console.log(JSON.stringify({...result, activeHeader: activeHeader.length, themeContrasts, failures}, null, 2))
  if (failures.length) process.exitCode = 1
}

main().catch((error) => {console.error(error); process.exitCode = 1})
