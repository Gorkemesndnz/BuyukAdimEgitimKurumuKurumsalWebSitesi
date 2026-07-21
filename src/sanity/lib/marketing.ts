import {aboutContent} from '@/data/about'
import {homeFaqs, homeHighlights, homeReasons, supportSignals} from '@/data/home'
import {firstSteps} from '@/data/first-steps'
import {sanityFetch} from './live'
import {
  ABOUT_PAGE_QUERY,
  FEATURED_TEAM_MEMBERS_QUERY,
  HOME_PAGE_QUERY,
  MARKETING_SITEMAP_QUERY,
  SERVICES_QUERY,
} from '../queries/marketing'
import {action, features, icon, imageUrl, section, seo, text, type RawImage, type RawRecord} from './marketing/shared'
import {mapServices, staticServices} from './marketing/services'
import {mapTeam} from './marketing/team'
import type {AboutPageContent, HeroSlideContent, HomePageContent} from './marketing/types'

export type * from './marketing/types'
export {getServiceBySlug, getServices, getServicesPageContent} from './marketing/services'
export {getTeamContent} from './marketing/team'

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
    return {...fallbackHome, services: staticServices, team: []}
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

export async function getMarketingSitemapData() {
  try { const {data} = await sanityFetch({query: MARKETING_SITEMAP_QUERY}); return data } catch { return null }
}
