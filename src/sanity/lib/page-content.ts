import {sanityFetch} from './live'
import {client} from './client'
import {BLOG_PAGE_QUERY, CONTACT_PAGE_QUERY, GALLERY_PAGE_QUERY} from '../queries/pages'

type SeoContent = {title?: string; description?: string; image?: unknown}

export type BlogPageContent = {
  introEyebrow?: string
  introTitle: string
  introDescription: string
  allPostsLabel: string
  emptyMessage: string
  relatedEyebrow: string
  relatedTitle: string
  sidebarTipLabel: string
  sidebarTip: string
  seo?: SeoContent
}

export type GalleryPageContent = {
  introEyebrow?: string
  introTitle: string
  introDescription: string
  emptyMessage: string
  seo?: SeoContent
}

export type ContactPageContent = {
  introEyebrow?: string
  introTitle: string
  introDescription: string
  channelsHeading: string
  locationHeading: string
  formEyebrow: string
  formTitle: string
  formDescription: string
  callTimeOptions: string[]
  topicOptions: string[]
  successMessage: string
  errorMessage: string
  disabledMessage: string
  emailSubject: string
  seo?: SeoContent
}

export const fallbackBlogPage: BlogPageContent = {
  introEyebrow: undefined,
  introTitle: 'Süreci anlamaya yardımcı, sade içerikler.',
  introDescription: 'Eğitim grupları, RAM süreci ve günlük hayatta destekleyici öneriler hakkında yazılar.',
  allPostsLabel: 'Tüm yazılar',
  emptyMessage: 'Bu kategoride henüz yayınlanmış bir yazı bulunmuyor.',
  relatedEyebrow: 'Benzer içerikler',
  relatedTitle: 'Aile rehberinden devam edin.',
  sidebarTipLabel: 'Pratik uygulama',
  sidebarTip: 'Yazıdaki önerileri bir günlük rutine dönüştürmek için önce tek bir zaman aralığı seçin.',
  seo: {title: 'Blog', description: 'Eğitim grupları, RAM süreci ve evde destek hakkında ailelere yönelik rehber yazılar.'},
}

export const fallbackGalleryPage: GalleryPageContent = {
  introEyebrow: undefined,
  introTitle: 'Kurumdan kareler.',
  introDescription: 'Merkez ortamı, eğitim alanları ve etkinliklerden fotoğraflar bu alanda yer alır.',
  emptyMessage: 'Galerimize yeni fotoğraflar çok yakında eklenecek.',
  seo: {title: 'Galeri', description: "Özel Büyük Adım'ın merkez ortamı, eğitim alanları ve kurumdan kareleri."},
}

export const fallbackContactPage: ContactPageContent = {
  introEyebrow: undefined,
  introTitle: 'Bize ulaşın.',
  introDescription: 'Kurum ziyareti, değerlendirme süreci ve eğitim programları hakkında bilgi almak için telefon, WhatsApp, Instagram veya e-posta üzerinden bizimle iletişime geçebilirsiniz.',
  channelsHeading: 'İletişim kanalları',
  locationHeading: 'Kurum konumu',
  formEyebrow: 'Mesaj formu',
  formTitle: 'Bize mesaj gönderin',
  formDescription: 'Bilgilerinizi bırakın, seçtiğiniz saat diliminde size geri dönüş yapalım.',
  callTimeOptions: ['09:00 - 10:00', '10:00 - 11:00', '11:00 - 12:00', '12:00 - 13:00', '13:00 - 14:00', '14:00 - 15:00', '15:00 - 16:00', '16:00 - 17:00'],
  topicOptions: ['Eğitim programları', 'Değerlendirme süreci', 'Kurum ziyareti', 'RAM süreci'],
  successMessage: 'Talebiniz alındı. Seçtiğiniz saat aralığında sizi arayacağız.',
  errorMessage: 'Talebiniz gönderilemedi. Lütfen tekrar deneyin veya telefonla bize ulaşın.',
  disabledMessage: 'Mesaj formu geçici olarak kullanılamıyor. Lütfen telefon veya WhatsApp üzerinden bize ulaşın.',
  emailSubject: 'Web sitesi - Yeni geri dönüş talebi',
  seo: {title: 'İletişim', description: 'Özel Büyük Adım iletişim bilgileri, mesaj formu, WhatsApp, telefon, çalışma saatleri ve Amasya konum bilgisi.'},
}

function mergeDefined<T extends object>(fallback: T, value: Partial<T> | null | undefined): T {
  if (!value) return fallback
  return Object.fromEntries(Object.entries(fallback).map(([key, fallbackValue]) => {
    const nextValue = value[key as keyof T]
    if (Array.isArray(fallbackValue)) return [key, Array.isArray(nextValue) && nextValue.length ? nextValue : fallbackValue]
    return [key, nextValue === undefined || nextValue === null || nextValue === '' ? fallbackValue : nextValue]
  })) as T
}

export async function getBlogPageContent() {
  try {
    const {data} = await sanityFetch({query: BLOG_PAGE_QUERY})
    return mergeDefined(fallbackBlogPage, data as Partial<BlogPageContent> | null)
  } catch {
    return fallbackBlogPage
  }
}

export async function getGalleryPageContent() {
  try {
    const {data} = await sanityFetch({query: GALLERY_PAGE_QUERY})
    return mergeDefined(fallbackGalleryPage, data as Partial<GalleryPageContent> | null)
  } catch {
    return fallbackGalleryPage
  }
}

export async function getContactPageContent() {
  try {
    const {data} = await sanityFetch({query: CONTACT_PAGE_QUERY})
    return mergeDefined(fallbackContactPage, data as Partial<ContactPageContent> | null)
  } catch {
    return fallbackContactPage
  }
}

export async function getFreshContactPageContent() {
  try {
    const data = await client.withConfig({useCdn: false}).fetch(CONTACT_PAGE_QUERY)
    return mergeDefined(fallbackContactPage, data as Partial<ContactPageContent> | null)
  } catch {
    return fallbackContactPage
  }
}
