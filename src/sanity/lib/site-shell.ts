import {stegaClean} from '@sanity/client/stega'
import {navigation as fallbackNavigation} from '@/data/site'
import {sanityFetch} from './live'
import {resolveSiteSettings, type ContactChannel, type RawSettings, type ResolvedSiteSettings} from './settings'
import {SITE_SHELL_QUERY} from '../queries/site-shell'

export type NavigationPlacement = 'header' | 'footerPrimary' | 'footerLegal'
export type HeaderShortcutType = 'whatsapp' | 'instagram' | 'contact'
export type MobileQuickActionType = 'phone' | 'whatsapp' | 'directions'
export type FooterContactType = 'phone' | 'whatsapp' | 'email' | 'instagram' | 'address'

export type NavigationItem = {
  key: string
  label: string
  href: string
  placements: NavigationPlacement[]
  external: boolean
  openInNewTab: boolean
}

export type HeaderShortcut = {
  key: string
  type: HeaderShortcutType
  label: string
  href: string
  external: boolean
}

export type MobileQuickAction = {
  key: string
  type: MobileQuickActionType
  label: string
  href: string
  external: boolean
}

export type ResolvedNavigationSettings = {
  headerItems: NavigationItem[]
  footerPrimaryItems: NavigationItem[]
  footerLegalItems: NavigationItem[]
  headerShortcuts: HeaderShortcut[]
  mobileQuickActions: MobileQuickAction[]
}

export type FooterContactItem = {
  key: FooterContactType
  type: FooterContactType
  label: string
  displayText: string
  href: string
  external: boolean
}

export type ResolvedFooterSettings = {
  description: string
  quickLinksHeading: string
  socialHeading: string
  contactHeading: string
  contactItems: FooterContactItem[]
  copyrightSuffix: string
  cookiePreferencesLabel: string
  backToTopLabel: string
}

export type ResolvedSiteShell = {
  site: ResolvedSiteSettings
  navigation: ResolvedNavigationSettings
  footer: ResolvedFooterSettings
}

type RawNavigationItem = {
  _key?: string
  label?: string
  linkType?: string
  internalPage?: string
  externalUrl?: string
  openInNewTab?: boolean
  placements?: string[]
  status?: string
}

type RawAction = {_key?: string; type?: string; label?: string; status?: string}
type RawNavigationSettings = {items?: RawNavigationItem[]; headerShortcuts?: RawAction[]; mobileQuickActions?: RawAction[]}
type RawFooterSettings = {
  description?: string
  quickLinksHeading?: string
  socialHeading?: string
  contactHeading?: string
  contactItems?: string[]
  copyrightSuffix?: string
  cookiePreferencesLabel?: string
  backToTopLabel?: string
}
type RawSiteShell = {site?: RawSettings | null; navigation?: RawNavigationSettings | null; footer?: RawFooterSettings | null}

const internalRoutes: Record<string, string> = {
  home: '/',
  about: '/hakkimizda',
  services: '/hizmetler',
  team: '/kadromuz',
  blog: '/blog',
  gallery: '/galeri',
  contact: '/iletisim',
  privacy: '/kvkk-aydinlatma-metni',
  cookies: '/cerez-politikasi',
}

const validPlacements = new Set<NavigationPlacement>(['header', 'footerPrimary', 'footerLegal'])
const footerDefaults: Omit<ResolvedFooterSettings, 'contactItems'> = {
  description: 'Her bireyin gelişim yolculuğunda ailelerle birlikte; sevgi, sabır ve uzmanlıkla ilerliyoruz.',
  quickLinksHeading: 'Hızlı erişim',
  socialHeading: 'Sosyal medya hesaplarımız',
  contactHeading: 'İletişim',
  copyrightSuffix: 'Tüm hakları saklıdır.',
  cookiePreferencesLabel: 'Çerez Tercihleri',
  backToTopLabel: 'Sayfanın başına dön',
}

function clean(value?: string) {
  return value ? stegaClean(value).trim() : ''
}

function safeHttpsUrl(value?: string) {
  const cleaned = clean(value)
  if (!cleaned) return ''
  try {
    const url = new URL(cleaned)
    return url.protocol === 'https:' ? url.toString() : ''
  } catch {
    return ''
  }
}

function fallbackItems(): NavigationItem[] {
  const primary = fallbackNavigation.map((item) => ({
    key: `fallback-${item.href}`,
    label: item.label,
    href: item.href,
    placements: ['header', 'footerPrimary'] as NavigationPlacement[],
    external: false,
    openInNewTab: false,
  }))
  return [
    ...primary,
    {key: 'fallback-privacy', label: 'KVKK Aydınlatma Metni', href: '/kvkk-aydinlatma-metni', placements: ['footerLegal'], external: false, openInNewTab: false},
    {key: 'fallback-cookies', label: 'Çerez Politikası', href: '/cerez-politikasi', placements: ['footerLegal'], external: false, openInNewTab: false},
  ]
}

function resolveNavigationItem(item: RawNavigationItem, index: number): NavigationItem | null {
  if (item.status === 'hidden') return null
  const external = clean(item.linkType) === 'external'
  const href = external ? safeHttpsUrl(item.externalUrl) : internalRoutes[clean(item.internalPage)]
  const label = clean(item.label)
  const placements = (item.placements || []).map((placement) => clean(placement)).filter((placement): placement is NavigationPlacement => validPlacements.has(placement as NavigationPlacement))
  if (!href || !label || !placements.length) return null
  return {key: clean(item._key) || `navigation-${index}`, label, href, placements, external, openInNewTab: external && Boolean(item.openInNewTab)}
}

function primaryChannel(channels: ContactChannel[], type: ContactChannel['type']) {
  const matches = channels.filter((channel) => channel.type === type)
  return matches.find((channel) => channel.isPrimary) || matches[0]
}

function resolveHeaderShortcuts(raw: RawNavigationSettings | null | undefined, site: ResolvedSiteSettings): HeaderShortcut[] {
  const defaults: RawAction[] = [
    {_key: 'whatsapp', type: 'whatsapp', label: 'WhatsApp üzerinden iletişim'},
    {_key: 'instagram', type: 'instagram', label: 'Instagram'},
    {_key: 'contact', type: 'contact', label: 'İletişim sayfası'},
  ]
  const actions = raw?.headerShortcuts ?? defaults
  const seen = new Set<string>()
  return actions.flatMap((action, index) => {
    const type = clean(action.type) as HeaderShortcutType
    if (action.status === 'hidden' || seen.has(type) || !['whatsapp', 'instagram', 'contact'].includes(type)) return []
    let href = type === 'contact' ? '/iletisim' : type === 'whatsapp' ? site.whatsappHref : site.instagram
    if (!href) return []
    seen.add(type)
    return [{key: clean(action._key) || `header-${index}`, type, label: clean(action.label) || type, href, external: type !== 'contact'}]
  }).slice(0, 3)
}

function resolveMobileQuickActions(raw: RawNavigationSettings | null | undefined, site: ResolvedSiteSettings): MobileQuickAction[] {
  const defaults: RawAction[] = [
    {_key: 'phone', type: 'phone', label: 'Ara'},
    {_key: 'whatsapp', type: 'whatsapp', label: 'WhatsApp'},
    {_key: 'directions', type: 'directions', label: 'Yol Tarifi'},
  ]
  const actions = raw?.mobileQuickActions ?? defaults
  const seen = new Set<string>()
  return actions.flatMap((action, index) => {
    const type = clean(action.type) as MobileQuickActionType
    if (action.status === 'hidden' || seen.has(type) || !['phone', 'whatsapp', 'directions'].includes(type)) return []
    const destination = type === 'phone' ? site.phoneHref : type === 'whatsapp' ? site.whatsappHref : site.mapsHref
    const href = destination || '/iletisim'
    seen.add(type)
    return [{key: clean(action._key) || `mobile-${index}`, type, label: clean(action.label) || type, href, external: href.startsWith('http')}]
  }).slice(0, 3)
}

function resolveNavigation(raw: RawNavigationSettings | null | undefined, site: ResolvedSiteSettings): ResolvedNavigationSettings {
  const resolved = raw?.items?.map(resolveNavigationItem).filter((item): item is NavigationItem => Boolean(item)) || []
  const fallback = fallbackItems()
  const items = resolved.length ? resolved : fallback
  const headerItems = items.filter((item) => item.placements.includes('header')).slice(0, 6)
  const footerPrimaryItems = items.filter((item) => item.placements.includes('footerPrimary'))
  const footerLegalItems = items.filter((item) => item.placements.includes('footerLegal'))
  return {
    headerItems: headerItems.length ? headerItems : fallback.filter((item) => item.placements.includes('header')),
    footerPrimaryItems: footerPrimaryItems.length ? footerPrimaryItems : fallback.filter((item) => item.placements.includes('footerPrimary')),
    footerLegalItems: footerLegalItems.length ? footerLegalItems : fallback.filter((item) => item.placements.includes('footerLegal')),
    headerShortcuts: resolveHeaderShortcuts(raw, site),
    mobileQuickActions: resolveMobileQuickActions(raw, site),
  }
}

function resolveFooterContact(type: FooterContactType, site: ResolvedSiteSettings): FooterContactItem | null {
  if (type === 'address') return {key: type, type, label: 'Adres', displayText: site.address, href: site.mapsHref, external: true}
  const channel = primaryChannel(site.channels, type)
  if (!channel) return null
  return {key: type, type, label: channel.label, displayText: channel.displayText, href: channel.href, external: channel.href.startsWith('http')}
}

function resolveFooter(raw: RawFooterSettings | null | undefined, site: ResolvedSiteSettings): ResolvedFooterSettings {
  const requested = raw?.contactItems?.map((item) => clean(item) as FooterContactType).filter((item) => ['phone', 'whatsapp', 'email', 'instagram', 'address'].includes(item))
    ?? ['phone', 'email', 'instagram', 'address']
  const unique = [...new Set(requested)]
  return {
    description: clean(raw?.description) || footerDefaults.description,
    quickLinksHeading: clean(raw?.quickLinksHeading) || footerDefaults.quickLinksHeading,
    socialHeading: clean(raw?.socialHeading) || footerDefaults.socialHeading,
    contactHeading: clean(raw?.contactHeading) || footerDefaults.contactHeading,
    contactItems: unique.map((type) => resolveFooterContact(type, site)).filter((item): item is FooterContactItem => Boolean(item)),
    copyrightSuffix: clean(raw?.copyrightSuffix) || footerDefaults.copyrightSuffix,
    cookiePreferencesLabel: clean(raw?.cookiePreferencesLabel) || footerDefaults.cookiePreferencesLabel,
    backToTopLabel: clean(raw?.backToTopLabel) || footerDefaults.backToTopLabel,
  }
}

export function resolveSiteShell(raw?: RawSiteShell | null): ResolvedSiteShell {
  const site = resolveSiteSettings(raw?.site)
  return {site, navigation: resolveNavigation(raw?.navigation, site), footer: resolveFooter(raw?.footer, site)}
}

export async function getSiteShell() {
  try {
    const {data} = await sanityFetch({query: SITE_SHELL_QUERY})
    return resolveSiteShell(data as RawSiteShell | null)
  } catch {
    return resolveSiteShell()
  }
}
