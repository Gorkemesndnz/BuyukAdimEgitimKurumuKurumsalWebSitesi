import {stegaClean} from '@sanity/client/stega'
import type {IconName} from '@/data/services'
import {resolveSafeUrl} from '@/lib/safe-url'
import {urlFor} from '../image'
import type {ActionContent, FeatureContent, ListingPageContent, SectionContent, SeoContent} from './types'

export type RawImage = {alt?: string; asset?: {metadata?: {lqip?: string}}; [key: string]: unknown}
export type RawRecord = Record<string, unknown>

const iconNames = new Set<IconName>([
  'heart', 'book', 'puzzle', 'movement', 'users', 'shield', 'message', 'route', 'sparkle', 'calendar', 'home', 'map',
])

export function text(value: unknown) {
  return typeof value === 'string' ? stegaClean(value).trim() : ''
}

export function icon(value: unknown, fallback: IconName = 'heart'): IconName {
  const clean = text(value) as IconName
  return iconNames.has(clean) ? clean : fallback
}

export function imageUrl(image: RawImage | undefined, width: number, height: number) {
  if (!image?.asset) return undefined
  return urlFor(image).width(width).height(height).fit('crop').auto('format').url()
}

export function section(value: unknown, fallback: SectionContent): SectionContent {
  const raw = (value || {}) as RawRecord
  return {
    eyebrow: text(raw.eyebrow) || fallback.eyebrow,
    title: text(raw.title) || fallback.title,
    description: text(raw.description) || fallback.description,
  }
}

export function action(value: unknown, fallback: ActionContent): ActionContent {
  const raw = (value || {}) as RawRecord
  const style = text(raw.style)
  const href = resolveSafeUrl(raw.href, {allow: ['internal', 'https']}) || fallback.href
  return {label: text(raw.label) || fallback.label, href, style: style === 'secondary' ? 'secondary' : fallback.style}
}

export function seo(value: unknown): SeoContent | undefined {
  if (!value) return undefined
  const raw = value as RawRecord
  const image = raw.image as RawImage | undefined
  return {
    title: text(raw.title) || undefined,
    description: text(raw.description) || undefined,
    imageUrl: imageUrl(image, 1200, 630),
  }
}

export function features(
  value: unknown,
  fallback: Array<{title: string; description: string; icon: IconName}>,
): FeatureContent[] {
  const source = Array.isArray(value) ? value : fallback
  return source
    .map((item, index) => {
      const raw = item as RawRecord
      return {
        key: text(raw._key) || `feature-${index}`,
        title: text(raw.title),
        description: text(raw.description),
        icon: icon(raw.icon),
      }
    })
    .filter((item) => item.title && item.description)
}

export function listingPage(rawValue: unknown, fallback: ListingPageContent): ListingPageContent {
  if (!rawValue) return fallback
  const raw = rawValue as RawRecord
  return {
    updatedAt: text(raw._updatedAt) || undefined,
    introEyebrow: text(raw.introEyebrow) || undefined,
    introTitle: text(raw.introTitle) || fallback.introTitle,
    introDescription: text(raw.introDescription) || fallback.introDescription,
    emptyMessage: text(raw.emptyMessage) || fallback.emptyMessage,
    seo: seo(raw.seo) || fallback.seo,
  }
}
