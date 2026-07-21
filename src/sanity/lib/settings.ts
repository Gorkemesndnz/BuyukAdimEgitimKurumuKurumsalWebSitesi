import {stegaClean} from '@sanity/client/stega'
import type {SanityImageSource} from '@sanity/image-url'
import {siteConfig} from '@/data/site'
import {resolveSafeUrl} from '@/lib/safe-url'
import {getThemePreset, THEME_PRESETS, type ThemePreset} from '@/lib/theme-presets'
import {client} from './client'
import {sanityFetch} from './live'
import {SITE_SETTINGS_QUERY} from '../queries/settings'
import {urlFor} from './image'

export type ContactChannelType = 'phone' | 'whatsapp' | 'email' | 'instagram' | 'custom'

export type ContactChannel = {
  key: string
  type: ContactChannelType
  label: string
  value: string
  displayText: string
  href: string
  isPrimary: boolean
}

export type ResolvedBrandSettings = {
  theme: ThemePreset
  themeColor: string
  backgroundColor: string
  primaryLogo?: string
  primaryLogoAlt: string
  inverseLogo?: string
  inverseLogoAlt: string
  brandIcon?: string
  seoImage?: string
}

export type ResolvedSiteSettings = {
  name: string
  legalName: string
  description: string
  siteUrl: string
  brand: ResolvedBrandSettings
  channels: ContactChannel[]
  phoneDisplay?: string
  phoneHref?: string
  whatsappDisplay?: string
  whatsappHref?: string
  email?: string
  instagram?: string
  instagramDisplay?: string
  locationName: string
  address: string
  workingHours: string
  mapsHref: string
  mapsEmbedHref: string
  latitude?: number
  longitude?: number
  founder: string
  founderTitle: string
  founderQuote: string
  founderInitials: string
  founderPhoto?: string
  founderPhotoAlt?: string
  globalCta: {title: string; phoneLabel: string; callbackLabel: string; whatsappLabel: string}
}

type RawChannel = {
  _key?: string
  type?: ContactChannelType
  label?: string
  value?: string
  displayText?: string
  whatsappMessage?: string
  customUrl?: string
  isPrimary?: boolean
  status?: string
}

type RawImage = {alt?: string; asset?: unknown; [key: string]: unknown}

export type RawSettings = {
  name?: string
  legalName?: string
  description?: string
  siteUrl?: string
  themePreset?: string
  primaryLogo?: RawImage
  inverseLogo?: RawImage
  brandIcon?: RawImage
  seo?: {image?: RawImage}
  globalCta?: {title?: string; phoneLabel?: string; callbackLabel?: string; whatsappLabel?: string}
  contactChannels?: RawChannel[]
  location?: {name?: string; address?: string; mapQuery?: string; latitude?: number; longitude?: number}
  workingHours?: string
  founderName?: string
  founderTitle?: string
  founderQuote?: string
  founderPhoto?: RawImage
  phone?: string
  whatsapp?: string
  email?: string
  address?: string
  mapsUrl?: string
  mapsEmbedUrl?: string
  instagramUrl?: string
  instagramUsername?: string
}

function clean(value?: string) {
  return value ? stegaClean(value).trim() : ''
}

function imageUrl(image: RawImage | undefined, size: 'logo' | 'icon' | 'social') {
  if (!image?.asset) return undefined
  const builder = urlFor(image as SanityImageSource).auto('format').fit('max')
  if (size === 'logo') return builder.height(160).url()
  if (size === 'icon') return builder.width(512).height(512).url()
  return builder.width(1200).height(630).url()
}

function internationalDigits(value: string) {
  let digits = value.replace(/\D/g, '')
  if (digits.startsWith('00')) digits = digits.slice(2)
  if (digits.startsWith('0')) digits = `90${digits.slice(1)}`
  else if (digits.length === 10) digits = `90${digits}`
  return digits
}

function instagramHref(value: string) {
  const trimmed = value.trim()
  if (/^https?:\/\//i.test(trimmed)) {
    const safeUrl = resolveSafeUrl(trimmed, {allow: ['https']})
    if (!safeUrl) return ''
    const hostname = new URL(safeUrl).hostname.toLowerCase()
    return hostname === 'instagram.com' || hostname === 'www.instagram.com' ? safeUrl : ''
  }
  const username = trimmed.replace(/^@/, '').replace(/^instagram\.com\//i, '').replace(/\/$/, '')
  return /^[A-Za-z0-9._]{1,30}$/.test(username) ? `https://www.instagram.com/${encodeURIComponent(username)}/` : ''
}

function resolveChannel(channel: RawChannel, index: number): ContactChannel | null {
  const type = channel.type
  const value = clean(channel.value)
  if (!type || !value || channel.status === 'hidden') return null

  let href = ''
  if (type === 'phone') href = resolveSafeUrl(`tel:+${internationalDigits(value)}`, {allow: ['tel']}) || ''
  if (type === 'whatsapp') {
    const message = clean(channel.whatsappMessage)
    const digits = internationalDigits(value)
    href = /^\d{8,15}$/.test(digits) ? `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}` : ''
  }
  if (type === 'email') href = resolveSafeUrl(`mailto:${value}`, {allow: ['mailto']}) || ''
  if (type === 'instagram') href = instagramHref(value)
  if (type === 'custom') href = resolveSafeUrl(clean(channel.customUrl), {allow: ['https']}) || ''
  if (!href) return null

  return {
    key: clean(channel._key) || `${type}-${index}`,
    type,
    label: clean(channel.label) || type,
    value,
    displayText: clean(channel.displayText) || value,
    href,
    isPrimary: Boolean(channel.isPrimary),
  }
}

function primary(channels: ContactChannel[], type: ContactChannelType) {
  const matches = channels.filter((channel) => channel.type === type)
  return matches.find((channel) => channel.isPrimary) || matches[0]
}

function fallbackChannels(): ContactChannel[] {
  return [
    {key: 'phone', type: 'phone', label: 'Telefon', value: siteConfig.phoneDisplay, displayText: siteConfig.phoneDisplay, href: siteConfig.phoneHref, isPrimary: true},
    {key: 'whatsapp', type: 'whatsapp', label: 'WhatsApp', value: siteConfig.whatsappDisplay, displayText: siteConfig.whatsappDisplay, href: siteConfig.whatsappHref, isPrimary: true},
    {key: 'instagram', type: 'instagram', label: 'Instagram', value: siteConfig.instagramDisplay, displayText: siteConfig.instagramDisplay, href: siteConfig.instagram, isPrimary: true},
    {key: 'email', type: 'email', label: 'E-posta', value: siteConfig.email, displayText: siteConfig.email, href: `mailto:${siteConfig.email}`, isPrimary: true},
  ]
}

export function resolveSiteSettings(raw?: RawSettings | null): ResolvedSiteSettings {
  const channels = raw?.contactChannels?.map(resolveChannel).filter((channel): channel is ContactChannel => Boolean(channel)) || fallbackChannels()
  const phone = primary(channels, 'phone')
  const whatsapp = primary(channels, 'whatsapp')
  const email = primary(channels, 'email')
  const instagram = primary(channels, 'instagram')
  const locationName = clean(raw?.location?.name) || siteConfig.name
  const address = clean(raw?.location?.address) || clean(raw?.address) || siteConfig.address
  const latitude = raw?.location?.latitude
  const longitude = raw?.location?.longitude
  const hasCoordinates = typeof latitude === 'number' && typeof longitude === 'number'
  const destination = hasCoordinates
    ? `${latitude},${longitude}`
    : clean(raw?.location?.mapQuery) || `${locationName} ${address}`
  const encodedDestination = encodeURIComponent(destination)
  const founder = clean(raw?.founderName) || siteConfig.founder
  const name = clean(raw?.name) || siteConfig.name
  const legalName = clean(raw?.legalName) || siteConfig.legalName
  const theme = getThemePreset(clean(raw?.themePreset))
  const themeValues = THEME_PRESETS[theme]
  const primaryLogo = imageUrl(raw?.primaryLogo, 'logo')
  const inverseLogo = imageUrl(raw?.inverseLogo, 'logo') || primaryLogo
  const founderPhoto = raw?.founderPhoto?.asset
    ? urlFor(raw.founderPhoto).width(1000).height(1250).fit('crop').auto('format').url()
    : undefined
  const siteUrl = (resolveSafeUrl(clean(raw?.siteUrl), {allow: ['https']}) || siteConfig.siteUrl).replace(/\/+$/, '')

  return {
    name,
    legalName,
    description: clean(raw?.description) || siteConfig.description,
    siteUrl,
    brand: {
      theme,
      themeColor: themeValues.themeColor,
      backgroundColor: themeValues.backgroundColor,
      primaryLogo,
      primaryLogoAlt: clean(raw?.primaryLogo?.alt) || `${name} logosu`,
      inverseLogo,
      inverseLogoAlt: clean(raw?.inverseLogo?.alt) || clean(raw?.primaryLogo?.alt) || `${name} logosu`,
      brandIcon: imageUrl(raw?.brandIcon, 'icon'),
      seoImage: imageUrl(raw?.seo?.image, 'social'),
    },
    globalCta: {
      title: clean(raw?.globalCta?.title) || 'Sorularınız için yanınızdayız.',
      phoneLabel: clean(raw?.globalCta?.phoneLabel) || 'Hemen Arayın',
      callbackLabel: clean(raw?.globalCta?.callbackLabel) || 'Sizi Arayalım',
      whatsappLabel: clean(raw?.globalCta?.whatsappLabel) || 'WhatsApp üzerinden iletişim',
    },
    channels,
    phoneDisplay: phone?.displayText,
    phoneHref: phone?.href,
    whatsappDisplay: whatsapp?.displayText,
    whatsappHref: whatsapp?.href,
    email: email?.value,
    instagram: instagram?.href,
    instagramDisplay: instagram?.displayText,
    locationName,
    address,
    workingHours: clean(raw?.workingHours) || siteConfig.workingHours,
    mapsHref: `https://www.google.com/maps/dir/?api=1&destination=${encodedDestination}`,
    mapsEmbedHref: `https://www.google.com/maps?q=${encodedDestination}&output=embed`,
    latitude,
    longitude,
    founder,
    founderTitle: clean(raw?.founderTitle) || siteConfig.founderTitle,
    founderQuote: clean(raw?.founderQuote) || siteConfig.founderQuote,
    founderInitials: founder.split(/\s+/).map((part) => part[0]).join('').slice(0, 3).toLocaleUpperCase('tr-TR'),
    founderPhoto,
    founderPhotoAlt: clean(raw?.founderPhoto?.alt) || undefined,
  }
}

export async function getSiteSettings() {
  try {
    const {data} = await sanityFetch({query: SITE_SETTINGS_QUERY})
    return resolveSiteSettings(data as RawSettings | null)
  } catch {
    return resolveSiteSettings()
  }
}

export async function getFreshSiteSettings() {
  try {
    const data = await client.withConfig({useCdn: false}).fetch(SITE_SETTINGS_QUERY)
    return resolveSiteSettings(data as RawSettings | null)
  } catch {
    return resolveSiteSettings()
  }
}
