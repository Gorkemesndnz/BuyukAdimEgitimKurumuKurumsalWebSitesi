import {services as fallbackServices} from '@/data/services'
import {sanityFetch} from '../live'
import {SERVICE_BY_SLUG_QUERY, SERVICES_PAGE_QUERY, SERVICES_QUERY} from '../../queries/marketing'
import {icon, imageUrl, listingPage, seo, text, type RawImage, type RawRecord} from './shared'
import type {ListingPageContent, ServiceSummary} from './types'

function serviceFromRaw(value: unknown, index = 0): ServiceSummary | null {
  const raw = value as RawRecord
  const slug = text(raw.slug)
  const title = text(raw.title)
  if (!slug || !title) return null
  const image = raw.image as RawImage | undefined
  const tone = text(raw.tone)
  return {
    id: text(raw._id) || `service-${slug}`,
    slug,
    title,
    shortTitle: text(raw.shortTitle) || title,
    summary: text(raw.summary),
    description: text(raw.description),
    details: Array.isArray(raw.details) ? raw.details.map(text).filter(Boolean) : [],
    focusAreas: Array.isArray(raw.focusAreas) ? raw.focusAreas.map(text).filter(Boolean) : [],
    focusAreasTitle: text(raw.focusAreasTitle) || 'Desteklenen beceri alanları',
    contactButtonLabel: text(raw.contactButtonLabel) || 'Hizmet hakkında bilgi alın',
    icon: icon(raw.icon, 'book'),
    color: tone === 'sky' || tone === 'mint' || tone === 'navy' ? tone : 'aqua',
    order: typeof raw.order === 'number' ? raw.order : index,
    image: imageUrl(image, 1200, 900),
    imageAlt: text(image?.alt) || title,
    blurDataUrl: image?.asset?.metadata?.lqip,
    updatedAt: text(raw._updatedAt) || undefined,
    seo: seo(raw.seo),
  }
}

export const staticServices: ServiceSummary[] = fallbackServices.map((service, index) => ({
  id: `fallback-${service.slug}`,
  ...service,
  focusAreasTitle: 'Desteklenen beceri alanları',
  contactButtonLabel: 'Hizmet hakkında bilgi alın',
  order: index,
}))

export function mapServices(value: unknown): ServiceSummary[] {
  return Array.isArray(value)
    ? value.map(serviceFromRaw).filter((item): item is ServiceSummary => Boolean(item))
    : []
}

const fallbackServicesPage: ListingPageContent = {
  introTitle: 'İhtiyaca göre şekillenen destek alanları.',
  introDescription: 'Kurumda sunulan hizmetlerin kapsamını inceleyebilir, size uygun seçenekler için bizimle iletişime geçebilirsiniz.',
  emptyMessage: 'Yayınlanmış bir hizmet bulunmuyor.',
  seo: {title: 'Hizmetler', description: "Özel Büyük Adım'ın özel eğitim, otizm desteği, fizyoterapi ve rehabilitasyon hizmet alanları."},
}

export async function getServices(): Promise<ServiceSummary[]> {
  try {
    const {data} = await sanityFetch({query: SERVICES_QUERY})
    return mapServices(data)
  } catch {
    return staticServices
  }
}

export async function getServiceBySlug(slug: string): Promise<ServiceSummary | null> {
  try {
    const {data} = await sanityFetch({query: SERVICE_BY_SLUG_QUERY, params: {slug}})
    return data ? serviceFromRaw(data) : null
  } catch {
    return staticServices.find((item) => item.slug === slug) || null
  }
}

export async function getServicesPageContent() {
  try {
    const {data} = await sanityFetch({query: SERVICES_PAGE_QUERY})
    return listingPage(data, fallbackServicesPage)
  } catch {
    return fallbackServicesPage
  }
}
