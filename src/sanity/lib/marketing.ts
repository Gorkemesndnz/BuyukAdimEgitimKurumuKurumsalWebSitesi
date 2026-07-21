import {stegaClean} from '@sanity/client/stega'
import type {IconName} from '@/data/services'
import {aboutContent} from '@/data/about'
import {homeFaqs, homeHighlights, homeReasons, supportSignals} from '@/data/home'
import {homeTeamProfiles} from '@/data/home-team'
import {firstSteps} from '@/data/first-steps'
import {resolveSafeUrl} from '@/lib/safe-url'
import {services as fallbackServices} from '@/data/services'
import {teamMembers as fallbackTeamMembers, type TeamCategory} from '@/data/team'
import {urlFor} from './image'
import {sanityFetch} from './live'
import {
  ABOUT_PAGE_QUERY,
  FEATURED_TEAM_MEMBERS_QUERY,
  HOME_PAGE_QUERY,
  MARKETING_SITEMAP_QUERY,
  SERVICE_BY_SLUG_QUERY,
  SERVICES_PAGE_QUERY,
  SERVICES_QUERY,
  TEAM_GROUPS_QUERY,
  TEAM_MEMBERS_QUERY,
  TEAM_PAGE_QUERY,
} from '../queries/marketing'

export type SectionContent = {eyebrow: string; title: string; description: string}
export type ActionContent = {label: string; href: string; style?: 'primary' | 'secondary'}
export type SeoContent = {title?: string; description?: string; imageUrl?: string}
export type FeatureContent = {key: string; title: string; description: string; icon: IconName}
export type HeroSlideContent = {key: string; eyebrow?: string; title: string; description: string; tone: 'aqua' | 'mint' | 'sky'; image?: string; imageAlt?: string; blurDataUrl?: string}
export type FirstStepContent = {key: string; title: string; description: string; icon: IconName; stepNumber: number}

export type ServiceSummary = {
  id: string
  slug: string
  title: string
  shortTitle: string
  summary: string
  description: string
  details: string[]
  focusAreas: string[]
  focusAreasTitle: string
  contactButtonLabel: string
  icon: IconName
  color: 'aqua' | 'sky' | 'mint' | 'navy'
  order: number
  image?: string
  imageAlt?: string
  blurDataUrl?: string
  updatedAt?: string
  seo?: SeoContent
}

export type TeamGroupSummary = {id: string; slug: string; title: string; description?: string; layout: 'standard' | 'featured'; order: number}
export type TeamMemberSummary = {
  id: string
  name: string
  initials: string
  title: string
  specialties: string[]
  bio: string
  groupId: string
  groupTitle: string
  groupSlug: string
  order: number
  image?: string
  imageAlt?: string
  homeFeatured: boolean
}

export type HomePageContent = {
  updatedAt?: string
  heroSlides: HeroSlideContent[]
  heroPhoneLabel: string
  heroWhatsappLabel: string
  highlights: FeatureContent[]
  supportSection: SectionContent
  supportPrimaryAction: ActionContent
  supportSecondaryAction: ActionContent
  supportSignals: FeatureContent[]
  servicesSection: SectionContent
  servicesButtonLabel: string
  services: ServiceSummary[]
  firstStepsSection: SectionContent
  firstSteps: FirstStepContent[]
  whyUsSection: SectionContent
  founderEyebrow: string
  reasons: FeatureContent[]
  teamSection: SectionContent
  teamButtonLabel: string
  team: TeamMemberSummary[]
  gallerySection: SectionContent
  galleryButtonLabel: string
  blogSection: SectionContent
  blogButtonLabel: string
  faqSection: SectionContent
  faqs: Array<{key: string; question: string; answer: string}>
  seo?: SeoContent
}

export type AboutPageContent = {
  updatedAt?: string
  introEyebrow?: string
  introTitle: string
  introDescription: string
  purposes: Array<{key: string; title: string; description: string}>
  approach: {eyebrow: string; statement: string; title: string; description: string; points: string[]; image?: string; imageAlt?: string}
  founderEyebrow: string
  founderDescription: string
  founderImageLabel: string
  valuesSection: SectionContent
  values: FeatureContent[]
  facilitySection: SectionContent
  facilityVisuals: Array<{key: string; label: string; src: string; alt: string}>
  emptyVisualsMessage: string
  seo?: SeoContent
}

export type ListingPageContent = {updatedAt?: string; introEyebrow?: string; introTitle: string; introDescription: string; emptyMessage: string; seo?: SeoContent}

type RawImage = {alt?: string; asset?: {metadata?: {lqip?: string}}; [key: string]: unknown}
type RawRecord = Record<string, unknown>

const iconNames = new Set<IconName>(['heart', 'book', 'puzzle', 'movement', 'users', 'shield', 'message', 'route', 'sparkle', 'calendar', 'home', 'map'])

function text(value: unknown) {
  return typeof value === 'string' ? stegaClean(value).trim() : ''
}

function icon(value: unknown, fallback: IconName = 'heart'): IconName {
  const clean = text(value) as IconName
  return iconNames.has(clean) ? clean : fallback
}

function imageUrl(image: RawImage | undefined, width: number, height: number) {
  if (!image?.asset) return undefined
  return urlFor(image).width(width).height(height).fit('crop').auto('format').url()
}

function section(value: unknown, fallback: SectionContent): SectionContent {
  const raw = (value || {}) as RawRecord
  return {
    eyebrow: text(raw.eyebrow) || fallback.eyebrow,
    title: text(raw.title) || fallback.title,
    description: text(raw.description) || fallback.description,
  }
}

function action(value: unknown, fallback: ActionContent): ActionContent {
  const raw = (value || {}) as RawRecord
  const style = text(raw.style)
  const href = resolveSafeUrl(raw.href, {allow: ['internal', 'https']}) || fallback.href
  return {label: text(raw.label) || fallback.label, href, style: style === 'secondary' ? 'secondary' : fallback.style}
}

function seo(value: unknown): SeoContent | undefined {
  if (!value) return undefined
  const raw = value as RawRecord
  const image = raw.image as RawImage | undefined
  return {title: text(raw.title) || undefined, description: text(raw.description) || undefined, imageUrl: imageUrl(image, 1200, 630)}
}

function features(value: unknown, fallback: Array<{title: string; description: string; icon: IconName}>): FeatureContent[] {
  const source = Array.isArray(value) ? value : fallback
  return source.map((item, index) => {
    const raw = item as RawRecord
    return {key: text(raw._key) || `feature-${index}`, title: text(raw.title), description: text(raw.description), icon: icon(raw.icon)}
  }).filter((item) => item.title && item.description)
}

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

const staticServices: ServiceSummary[] = fallbackServices.map((service, index) => ({
  id: `fallback-${service.slug}`,
  ...service,
  focusAreasTitle: 'Desteklenen beceri alanları',
  contactButtonLabel: 'Hizmet hakkında bilgi alın',
  order: index,
}))

function teamFromRaw(value: unknown, index = 0): TeamMemberSummary | null {
  const raw = value as RawRecord
  const group = (raw.group || {}) as RawRecord
  const name = text(raw.name)
  const groupId = text(group._id)
  if (!name || !groupId || text(group.status) === 'archived') return null
  const photo = raw.photo as RawImage | undefined
  return {
    id: text(raw._id) || `member-${index}`,
    name,
    initials: name.split(/\s+/).map((part) => part[0]).join('').slice(0, 3).toLocaleUpperCase('tr-TR'),
    title: text(raw.title),
    specialties: Array.isArray(raw.specialties) ? raw.specialties.map(text).filter(Boolean) : [],
    bio: text(raw.bio),
    groupId,
    groupTitle: text(group.title),
    groupSlug: text(group.slug),
    order: typeof raw.order === 'number' ? raw.order : index,
    image: imageUrl(photo, 1000, 1200),
    imageAlt: text(photo?.alt) || `${name} profil fotoğrafı`,
    homeFeatured: Boolean(raw.homeFeatured),
  }
}

const fallbackGroupDefinitions: Array<{category: TeamCategory; slug: string; layout: 'standard' | 'featured'}> = [
  {category: 'Yönetim Kadromuz', slug: 'yonetim-kadromuz', layout: 'featured'},
  {category: 'Uzman Kadromuz', slug: 'uzman-kadromuz', layout: 'standard'},
  {category: 'Çalışma Arkadaşlarımız', slug: 'calisma-arkadaslarimiz', layout: 'standard'},
]

const staticGroups: TeamGroupSummary[] = fallbackGroupDefinitions.map((group, index) => ({id: `fallback-group-${index}`, slug: group.slug, title: group.category, layout: group.layout, order: index}))
const staticMembers: TeamMemberSummary[] = fallbackTeamMembers.map((member) => {
  const group = staticGroups.find((item) => item.title === member.category) || staticGroups[0]
  return {id: member.id, name: member.name, initials: member.initials, title: member.title, specialties: member.specialties, bio: member.bio, groupId: group.id, groupTitle: group.title, groupSlug: group.slug, order: member.order, image: member.image, imageAlt: `${member.name} temsili profil görseli`, homeFeatured: Boolean(member.homeFeatured)}
})

const fallbackHome: Omit<HomePageContent, 'services' | 'team'> = {
  heroSlides: [
    {key: 'hero-1', title: 'Her adımda birlikte güçleniyoruz.', description: 'Bireyin ihtiyaçlarını, ailenin yolculuğunu ve güvenli bir öğrenme ortamını merkeze alan destek yaklaşımı.', tone: 'aqua'},
    {key: 'hero-2', title: 'Yolculuğu birlikte planlayalım.', description: 'Sorularınızı dinlemek, süreci anlaşılır kılmak ve doğru yönlendirmeyi birlikte değerlendirmek için buradayız.', tone: 'mint', image: '/images/coloring-activity.webp', imageAlt: 'Boyama etkinliği yapan çocuklar'},
    {key: 'hero-3', title: 'Bireye özel hedefler, sıcak bir ortam.', description: 'Eğitim ve rehabilitasyon sürecini, bireyin güçlü yönlerini dikkate alarak şekillendiriyoruz.', tone: 'sky'},
  ],
  heroPhoneLabel: 'Hemen Arayın', heroWhatsappLabel: 'WhatsApp',
  highlights: features(homeHighlights, homeHighlights),
  supportSection: {eyebrow: 'Ne zaman bilgi almalıyım?', title: 'Aklınıza takılan bir gözlem varsa, ilk adımı ertelemeyin.', description: 'Her farklılık bir tanı anlamına gelmez. Ancak günlük yaşamda tekrar eden ve sizi düşündüren durumları bir uzmanla konuşmak, izlenebilecek yolu netleştirmeye yardımcı olabilir.'},
  supportPrimaryAction: {label: 'Sorunuzu paylaşın', href: '/iletisim'},
  supportSecondaryAction: {label: 'İlk adımları inceleyin', href: '#ilk-adimlar', style: 'secondary'},
  supportSignals: features(supportSignals, supportSignals),
  servicesSection: {eyebrow: 'Hizmet alanlarımız', title: 'Her gelişim yolculuğu kendine özgüdür.', description: "Amasya'daki özel eğitim ve rehabilitasyon merkezimizde sunulan doğrulanmış hizmetleri inceleyebilir, ihtiyaçlarınıza uygun süreci birlikte konuşabilirsiniz."},
  servicesButtonLabel: 'Tüm hizmetler',
  firstStepsSection: {eyebrow: 'İlk adımda ne yapmalıyım', title: 'İlk görüşmeden destek planına, süreci birlikte netleştirelim', description: "Nereden başlayacağınızı bilmiyorsanız yalnız değilsiniz. Amasya'daki özel eğitim ve rehabilitasyon merkezimizde ilk görüşmeden resmî yönlendirme ve destek planına kadar izlenebilecek adımları sade biçimde konuşalım."},
  firstSteps: firstSteps.map((step, index) => ({...step, key: `step-${index}`, stepNumber: index + 1})),
  whyUsSection: {eyebrow: 'Neden Büyük Adım?', title: 'Güvene dayalı, bireye özel bir yolculuk.', description: 'Büyük Adım yaklaşımını; bireysel planlama, aileyle açık iletişim, güvenli öğrenme ortamı ve düzenli gelişim takibi şekillendirir.'},
  founderEyebrow: 'Kurucumuzdan', reasons: features(homeReasons, homeReasons),
  teamSection: {eyebrow: 'Kadromuz', title: 'Her adımda aynı hedef için çalışan bir ekip.', description: 'Kurumun yayınlanmış ekip üyelerini ve uzmanlık alanlarını inceleyin.'},
  teamButtonLabel: 'Tüm kadromuz',
  gallerySection: {eyebrow: 'Kurumdan kareler', title: 'Sıcak, düzenli ve öğrenmeye açık alanlar.', description: 'Sınıflar, etkinlikler ve merkez ortamından güncel kareler.'},
  galleryButtonLabel: 'Galeriyi inceleyin',
  blogSection: {eyebrow: 'Blog & aile rehberi', title: 'Süreci anlamanıza yardımcı olacak yazılar.', description: 'Eğitim grupları, RAM süreci ve günlük yaşamı destekleyen konularda anlaşılır içerikler.'},
  blogButtonLabel: 'Tüm yazılar',
  faqSection: {eyebrow: 'Sıkça sorulanlar', title: 'İlk adımdan resmî yönlendirmeye, merak edilenler.', description: 'Özel eğitim ve rehabilitasyon sürecinde ailelerin ilk görüşme, RAM, hizmet seçimi ve kurumla iletişim hakkında sık sorduğu sorular.'},
  faqs: homeFaqs.map((item, index) => ({key: `faq-${index}`, ...item})),
  seo: {title: 'Özel Büyük Adım', description: 'Özel eğitim, fizyoterapi ve rehabilitasyon alanlarında aile odaklı destek.'},
}

function mapServices(value: unknown): ServiceSummary[] {
  return Array.isArray(value) ? value.map(serviceFromRaw).filter((item): item is ServiceSummary => Boolean(item)) : []
}

function mapTeam(value: unknown): TeamMemberSummary[] {
  return Array.isArray(value) ? value.map(teamFromRaw).filter((item): item is TeamMemberSummary => Boolean(item)) : []
}

export async function getHomePageContent(): Promise<HomePageContent> {
  try {
    const [{data: pageData}, {data: serviceData}, {data: teamData}] = await Promise.all([
      sanityFetch({query: HOME_PAGE_QUERY}), sanityFetch({query: SERVICES_QUERY}), sanityFetch({query: FEATURED_TEAM_MEMBERS_QUERY}),
    ])
    const raw = (pageData || {}) as RawRecord
    const pageExists = Boolean(pageData)
    const rawSlides = raw.heroSlides
    const slides = Array.isArray(rawSlides) ? rawSlides.map((item, index) => {
      const slide = item as RawRecord
      const image = slide.image as RawImage | undefined
      const tone = text(slide.tone)
      return {key: text(slide._key) || `slide-${index}`, eyebrow: text(slide.eyebrow) || undefined, title: text(slide.title), description: text(slide.description), tone: tone === 'mint' || tone === 'sky' ? tone : 'aqua', image: imageUrl(image, 1400, 1050), imageAlt: text(image?.alt) || undefined, blurDataUrl: image?.asset?.metadata?.lqip} satisfies HeroSlideContent
    }).filter((item) => item.title) : fallbackHome.heroSlides
    const rawSteps = raw.firstSteps
    const mappedSteps = Array.isArray(rawSteps) ? rawSteps.map((item, index) => {
      const step = item as RawRecord
      return {key: text(step._key) || `step-${index}`, title: text(step.title), description: text(step.description), icon: icon(step.icon, 'message'), stepNumber: index + 1}
    }).filter((item) => item.title && item.description) : fallbackHome.firstSteps
    const rawFaqs = raw.faqs
    const mappedFaqs = Array.isArray(rawFaqs) ? rawFaqs.map((item, index) => {
      const faq = item as RawRecord
      return {key: text(faq._key) || `faq-${index}`, question: text(faq.question), answer: text(faq.answer)}
    }).filter((item) => item.question && item.answer) : fallbackHome.faqs
    const featuredServices = mapServices(raw.featuredServices)
    const featuredTeam = mapTeam(raw.featuredTeam)

    return {
      ...fallbackHome,
      updatedAt: text(raw._updatedAt) || undefined,
      heroSlides: pageExists && slides.length ? slides : fallbackHome.heroSlides,
      heroPhoneLabel: text(raw.heroPhoneLabel) || fallbackHome.heroPhoneLabel,
      heroWhatsappLabel: text(raw.heroWhatsappLabel) || fallbackHome.heroWhatsappLabel,
      highlights: features(raw.highlights, homeHighlights),
      supportSection: section(raw.supportSection, fallbackHome.supportSection),
      supportPrimaryAction: action(raw.supportPrimaryAction, fallbackHome.supportPrimaryAction),
      supportSecondaryAction: action(raw.supportSecondaryAction, fallbackHome.supportSecondaryAction),
      supportSignals: features(raw.supportSignals, supportSignals),
      servicesSection: section(raw.servicesSection, fallbackHome.servicesSection),
      servicesButtonLabel: text(raw.servicesButtonLabel) || fallbackHome.servicesButtonLabel,
      services: featuredServices.length ? featuredServices : mapServices(serviceData),
      firstStepsSection: section(raw.firstStepsSection, fallbackHome.firstStepsSection),
      firstSteps: mappedSteps,
      whyUsSection: section(raw.whyUsSection, fallbackHome.whyUsSection),
      founderEyebrow: text(raw.founderEyebrow) || fallbackHome.founderEyebrow,
      reasons: features(raw.reasons, homeReasons),
      teamSection: section(raw.teamSection, fallbackHome.teamSection),
      teamButtonLabel: text(raw.teamButtonLabel) || fallbackHome.teamButtonLabel,
      team: featuredTeam.length ? featuredTeam : mapTeam(teamData),
      gallerySection: section(raw.gallerySection, fallbackHome.gallerySection),
      galleryButtonLabel: text(raw.galleryButtonLabel) || fallbackHome.galleryButtonLabel,
      blogSection: section(raw.blogSection, fallbackHome.blogSection),
      blogButtonLabel: text(raw.blogButtonLabel) || fallbackHome.blogButtonLabel,
      faqSection: section(raw.faqSection, fallbackHome.faqSection),
      faqs: mappedFaqs,
      seo: seo(raw.seo) || fallbackHome.seo,
    }
  } catch {
    return {...fallbackHome, services: staticServices, team: homeTeamProfiles.map((member, index) => ({id: member.id, name: member.name, initials: member.initials, title: member.designation, specialties: member.specialties, bio: member.quote, groupId: 'fallback', groupTitle: 'Kadromuz', groupSlug: 'kadromuz', order: index, image: member.src, imageAlt: `${member.name} temsili profil görseli`, homeFeatured: true}))}
  }
}

const fallbackAbout: AboutPageContent = {
  introTitle: aboutContent.intro.title, introDescription: aboutContent.intro.description,
  purposes: aboutContent.purpose.map((item, index) => ({key: `purpose-${index}`, ...item})),
  approach: {...aboutContent.approach, points: [...aboutContent.approach.points]},
  founderEyebrow: aboutContent.founder.eyebrow,
  founderDescription: aboutContent.founder.description,
  founderImageLabel: aboutContent.founder.visual.label,
  valuesSection: {eyebrow: 'Değerlerimiz', title: 'Yolumuzu belirleyen ilkeler.', description: 'Tüm kurum iletişiminde ve ailelerle olan ilişkimizde bu ilkeleri merkeze alırız.'},
  values: features(aboutContent.values, aboutContent.values),
  facilitySection: {eyebrow: aboutContent.facility.eyebrow, title: aboutContent.facility.title, description: aboutContent.facility.description},
  facilityVisuals: [],
  emptyVisualsMessage: 'Merkezimize ait güncel fotoğraflar yakında eklenecektir.',
  seo: {title: 'Hakkımızda', description: "Özel Büyük Adım Eğitim ve Rehabilitasyon Merkezi'nin yaklaşımı, değerleri ve aile odaklı çalışma anlayışı."},
}

export async function getAboutPageContent(): Promise<AboutPageContent> {
  try {
    const {data} = await sanityFetch({query: ABOUT_PAGE_QUERY})
    if (!data) return fallbackAbout
    const raw = data as RawRecord
    const approachRaw = (raw.approach || {}) as RawRecord
    const approachImage = approachRaw.image as RawImage | undefined
    const purposeRaw = raw.purposes
    const valueRaw = raw.values
    const visualRaw = raw.facilityVisuals
    return {
      updatedAt: text(raw._updatedAt) || undefined,
      introEyebrow: text(raw.introEyebrow) || undefined,
      introTitle: text(raw.introTitle) || fallbackAbout.introTitle,
      introDescription: text(raw.introDescription) || fallbackAbout.introDescription,
      purposes: Array.isArray(purposeRaw) ? purposeRaw.map((item, index) => {const value = item as RawRecord; return {key: text(value._key) || `purpose-${index}`, title: text(value.title), description: text(value.description)}}).filter((item) => item.title) : fallbackAbout.purposes,
      approach: {eyebrow: text(approachRaw.eyebrow) || fallbackAbout.approach.eyebrow, statement: text(approachRaw.statement) || fallbackAbout.approach.statement, title: text(approachRaw.title) || fallbackAbout.approach.title, description: text(approachRaw.description) || fallbackAbout.approach.description, points: Array.isArray(approachRaw.points) ? approachRaw.points.map(text).filter(Boolean) : fallbackAbout.approach.points, image: imageUrl(approachImage, 1400, 1050), imageAlt: text(approachImage?.alt) || undefined},
      founderEyebrow: text(raw.founderEyebrow) || fallbackAbout.founderEyebrow,
      founderDescription: text(raw.founderDescription) || fallbackAbout.founderDescription,
      founderImageLabel: text(raw.founderImageLabel) || fallbackAbout.founderImageLabel,
      valuesSection: section(raw.valuesSection, fallbackAbout.valuesSection),
      values: features(valueRaw, aboutContent.values),
      facilitySection: section(raw.facilitySection, fallbackAbout.facilitySection),
      facilityVisuals: Array.isArray(visualRaw) ? visualRaw.flatMap((item, index) => {const value = item as RawRecord; const image = value.image as RawImage | undefined; const src = imageUrl(image, 1400, 1050); return src ? [{key: text(value._key) || `visual-${index}`, label: text(value.label), src, alt: text(image?.alt) || text(value.label)}] : []}) : [],
      emptyVisualsMessage: text(raw.emptyVisualsMessage) || fallbackAbout.emptyVisualsMessage,
      seo: seo(raw.seo) || fallbackAbout.seo,
    }
  } catch { return fallbackAbout }
}

const fallbackServicesPage: ListingPageContent = {introTitle: 'İhtiyaca göre şekillenen destek alanları.', introDescription: 'Kurumda sunulan hizmetlerin kapsamını inceleyebilir, size uygun seçenekler için bizimle iletişime geçebilirsiniz.', emptyMessage: 'Yayınlanmış bir hizmet bulunmuyor.', seo: {title: 'Hizmetler', description: "Özel Büyük Adım'ın özel eğitim, otizm desteği, fizyoterapi ve rehabilitasyon hizmet alanları."}}
const fallbackTeamPage: ListingPageContent = {introTitle: 'Aynı hedef için birlikte çalışan bir ekip.', introDescription: 'Kurumumuzun yönetim, uzman ve destek kadrosunu inceleyebilirsiniz.', emptyMessage: 'Kadro bilgileri kurum yetkilileri tarafından güncellenmektedir.', seo: {title: 'Kadromuz', description: "Özel Büyük Adım'ın yönetim, uzman ve çalışma kadrosu."}}

function listingPage(rawValue: unknown, fallback: ListingPageContent): ListingPageContent {
  if (!rawValue) return fallback
  const raw = rawValue as RawRecord
  return {updatedAt: text(raw._updatedAt) || undefined, introEyebrow: text(raw.introEyebrow) || undefined, introTitle: text(raw.introTitle) || fallback.introTitle, introDescription: text(raw.introDescription) || fallback.introDescription, emptyMessage: text(raw.emptyMessage) || fallback.emptyMessage, seo: seo(raw.seo) || fallback.seo}
}

export async function getServices(): Promise<ServiceSummary[]> {
  try { const {data} = await sanityFetch({query: SERVICES_QUERY}); return mapServices(data) } catch { return staticServices }
}

export async function getServiceBySlug(slug: string): Promise<ServiceSummary | null> {
  try { const {data} = await sanityFetch({query: SERVICE_BY_SLUG_QUERY, params: {slug}}); return data ? serviceFromRaw(data) : null } catch { return staticServices.find((item) => item.slug === slug) || null }
}

export async function getServicesPageContent() {
  try { const {data} = await sanityFetch({query: SERVICES_PAGE_QUERY}); return listingPage(data, fallbackServicesPage) } catch { return fallbackServicesPage }
}

export async function getTeamContent(): Promise<{page: ListingPageContent; groups: TeamGroupSummary[]; members: TeamMemberSummary[]}> {
  try {
    const [{data: pageData}, {data: groupData}, {data: memberData}] = await Promise.all([sanityFetch({query: TEAM_PAGE_QUERY}), sanityFetch({query: TEAM_GROUPS_QUERY}), sanityFetch({query: TEAM_MEMBERS_QUERY})])
    const groups = Array.isArray(groupData) ? groupData.map((item, index) => {const raw = item as RawRecord; return {id: text(raw._id), slug: text(raw.slug), title: text(raw.title), description: text(raw.description) || undefined, layout: text(raw.layout) === 'featured' ? 'featured' as const : 'standard' as const, order: typeof raw.order === 'number' ? raw.order : index}}).filter((item) => item.id && item.slug) : []
    return {page: listingPage(pageData, fallbackTeamPage), groups, members: mapTeam(memberData)}
  } catch { return {page: fallbackTeamPage, groups: staticGroups, members: staticMembers} }
}

export async function getMarketingSitemapData() {
  try { const {data} = await sanityFetch({query: MARKETING_SITEMAP_QUERY}); return data } catch { return null }
}
