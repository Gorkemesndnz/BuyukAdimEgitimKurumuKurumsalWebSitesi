import {getCliClient} from 'sanity/cli'
import {aboutContent} from '../../src/data/about'
import {firstSteps} from '../../src/data/first-steps'
import {homeFaqs, homeHighlights, homeReasons, supportSignals} from '../../src/data/home'
import {services} from '../../src/data/services'

const removedLegacyMockMemberIds = [
  'mert-arslan',
  'ayse-demir',
  'emre-kaya',
  'elif-su-yilmaz',
  'zeynep-akkaya',
  'can-ozkan',
] as const

const commit = process.argv.includes('--commit')
const client = getCliClient({apiVersion: '2026-07-21'})

const teamGroups = [
  {legacyKey: 'Yönetim Kadromuz', title: 'Yönetim Kadromuz', slug: 'yonetim-kadromuz', description: 'Kurum yönetimi ve koordinasyonundan sorumlu ekip üyeleri.', layout: 'featured', order: 0},
  {legacyKey: 'Uzman Kadromuz', title: 'Uzman Kadromuz', slug: 'uzman-kadromuz', description: 'Eğitim ve rehabilitasyon programlarını yürüten uzman ekip üyeleri.', layout: 'standard', order: 1},
  {legacyKey: 'Çalışma Arkadaşlarımız', title: 'Çalışma Arkadaşlarımız', slug: 'calisma-arkadaslarimiz', description: 'Kurumun günlük işleyişini destekleyen ekip üyeleri.', layout: 'standard', order: 2},
] as const

function keyed<T extends object>(items: readonly T[], prefix: string) {
  return items.map((item, index) => ({_key: `${prefix}-${index + 1}`, _type: 'featureItem', ...item}))
}

async function upsertOrdinaryDocument(type: string, legacyKey: string, values: Record<string, unknown>) {
  const existing = await client.fetch<{_id: string} | null>('*[_type == $type && legacyKey == $legacyKey][0]{_id}', {type, legacyKey})
  if (!commit) return existing?._id || `dry-run:${type}:${legacyKey}`
  if (existing?._id) {
    await client.patch(existing._id).set(values).commit()
    return existing._id
  }
  const created = await client.create({_type: type, legacyKey, ...values})
  return created._id
}

async function findColoringAsset() {
  return client.fetch<{_id: string} | null>('*[_type == "sanity.imageAsset" && originalFilename == "coloring-activity.webp"][0]{_id}')
}

async function migrateServices() {
  const ids: string[] = []
  for (const [index, service] of services.entries()) {
    const id = await upsertOrdinaryDocument('service', service.slug, {
      title: service.title,
      shortTitle: service.shortTitle,
      slug: {_type: 'slug', current: service.slug},
      summary: service.summary,
      description: service.description,
      details: service.details,
      focusAreas: service.focusAreas,
      focusAreasTitle: 'Desteklenen beceri alanları',
      contactButtonLabel: 'Hizmet hakkında bilgi alın',
      icon: service.icon,
      tone: service.color,
      order: index,
      status: 'active',
      seo: {title: service.title, description: service.summary},
    })
    ids.push(id)
  }
  return ids
}

async function migrateTeamGroups() {
  const ids = new Map<string, string>()
  for (const group of teamGroups) {
    const id = await upsertOrdinaryDocument('teamGroup', group.legacyKey, {
      title: group.title,
      slug: {_type: 'slug', current: group.slug},
      description: group.description,
      layout: group.layout,
      order: group.order,
      status: 'active',
    })
    ids.set(group.legacyKey, id)
  }
  return ids
}

async function migrateHomePage(serviceIds: string[]) {
  if (!commit) return
  const coloringAsset = await findColoringAsset()
  const heroImage = coloringAsset ? {image: {_type: 'image', alt: 'Boyama etkinliği yapan çocuklar', asset: {_type: 'reference', _ref: coloringAsset._id}}} : {}
  await client.createOrReplace({
    _id: 'homePage', _type: 'homePage',
    heroSlides: [
      {_key: 'hero-together', _type: 'heroSlide', title: 'Her adımda birlikte güçleniyoruz.', description: 'Bireyin ihtiyaçlarını, ailenin yolculuğunu ve güvenli bir öğrenme ortamını merkeze alan destek yaklaşımı.', tone: 'aqua'},
      {_key: 'hero-plan', _type: 'heroSlide', title: 'Yolculuğu birlikte planlayalım.', description: 'Sorularınızı dinlemek, süreci anlaşılır kılmak ve doğru yönlendirmeyi birlikte değerlendirmek için buradayız.', tone: 'mint', ...heroImage},
      {_key: 'hero-goals', _type: 'heroSlide', title: 'Bireye özel hedefler, sıcak bir ortam.', description: 'Eğitim ve rehabilitasyon sürecini, bireyin güçlü yönlerini dikkate alarak şekillendiriyoruz.', tone: 'sky'},
    ],
    heroPhoneLabel: 'Hemen Arayın', heroWhatsappLabel: 'WhatsApp',
    highlights: keyed(homeHighlights, 'highlight'),
    supportSection: {eyebrow: 'Ne zaman bilgi almalıyım?', title: 'Aklınıza takılan bir gözlem varsa, ilk adımı ertelemeyin.', description: 'Her farklılık bir tanı anlamına gelmez. Ancak günlük yaşamda tekrar eden ve sizi düşündüren durumları bir uzmanla konuşmak, izlenebilecek yolu netleştirmeye yardımcı olabilir.'},
    supportPrimaryAction: {_type: 'callToAction', label: 'Sorunuzu paylaşın', href: '/iletisim', style: 'primary'},
    supportSecondaryAction: {_type: 'callToAction', label: 'İlk adımları inceleyin', href: '#ilk-adimlar', style: 'secondary'},
    supportSignals: keyed(supportSignals, 'signal'),
    servicesSection: {eyebrow: 'Hizmet alanlarımız', title: 'Her gelişim yolculuğu kendine özgüdür.', description: "Amasya'daki özel eğitim ve rehabilitasyon merkezimizde sunulan doğrulanmış hizmetleri inceleyebilir, ihtiyaçlarınıza uygun süreci birlikte konuşabilirsiniz."},
    servicesButtonLabel: 'Tüm hizmetler',
    featuredServices: serviceIds.map((id, index) => ({_key: `service-${index + 1}`, _type: 'reference', _ref: id})),
    firstStepsSection: {eyebrow: 'İlk adımda ne yapmalıyım', title: 'İlk görüşmeden destek planına, süreci birlikte netleştirelim', description: "Nereden başlayacağınızı bilmiyorsanız yalnız değilsiniz. Amasya'daki özel eğitim ve rehabilitasyon merkezimizde ilk görüşmeden resmî yönlendirme ve destek planına kadar izlenebilecek adımları sade biçimde konuşalım."},
    firstSteps: firstSteps.map((step, index) => ({_key: `step-${index + 1}`, _type: 'firstStep', title: step.title, description: step.description, icon: step.icon})),
    whyUsSection: {eyebrow: 'Neden Büyük Adım?', title: 'Güvene dayalı, bireye özel bir yolculuk.', description: 'Büyük Adım yaklaşımını; bireysel planlama, aileyle açık iletişim, güvenli öğrenme ortamı ve düzenli gelişim takibi şekillendirir.'},
    founderEyebrow: 'Kurucumuzdan', reasons: keyed(homeReasons, 'reason'),
    teamSection: {eyebrow: 'Kadromuz', title: 'Her adımda aynı hedef için çalışan bir ekip.', description: 'Kurumun yayınlanmış ekip üyelerini ve uzmanlık alanlarını inceleyin.'},
    teamButtonLabel: 'Tüm kadromuz', featuredTeam: [],
    gallerySection: {eyebrow: 'Kurumdan kareler', title: 'Sıcak, düzenli ve öğrenmeye açık alanlar.', description: 'Sınıflar, etkinlikler ve merkez ortamından güncel kareler.'}, galleryButtonLabel: 'Galeriyi inceleyin',
    blogSection: {eyebrow: 'Blog & aile rehberi', title: 'Süreci anlamanıza yardımcı olacak yazılar.', description: 'Eğitim grupları, RAM süreci ve günlük yaşamı destekleyen konularda anlaşılır içerikler.'}, blogButtonLabel: 'Tüm yazılar',
    faqSection: {eyebrow: 'Sıkça sorulanlar', title: 'İlk adımdan resmî yönlendirmeye, merak edilenler.', description: 'Özel eğitim ve rehabilitasyon sürecinde ailelerin ilk görüşme, RAM, hizmet seçimi ve kurumla iletişim hakkında sık sorduğu sorular.'},
    faqs: homeFaqs.map((faq, index) => ({_key: `faq-${index + 1}`, _type: 'faqItem', ...faq})),
    seo: {title: 'Özel Büyük Adım', description: 'Özel eğitim, fizyoterapi ve rehabilitasyon alanlarında aile odaklı destek.'},
  })
}

async function migratePageSingletons() {
  if (!commit) return
  await client.createOrReplace({
    _id: 'aboutPage', _type: 'aboutPage',
    introTitle: aboutContent.intro.title, introDescription: aboutContent.intro.description,
    purposes: aboutContent.purpose.map((item, index) => ({_key: `purpose-${index + 1}`, _type: 'purpose', ...item})),
    approach: {_type: 'object', eyebrow: aboutContent.approach.eyebrow, statement: aboutContent.approach.statement, title: aboutContent.approach.title, description: aboutContent.approach.description, points: aboutContent.approach.points},
    founderEyebrow: aboutContent.founder.eyebrow, founderDescription: aboutContent.founder.description, founderImageLabel: aboutContent.founder.visual.label,
    valuesSection: {eyebrow: 'Değerlerimiz', title: 'Yolumuzu belirleyen ilkeler.', description: 'Tüm kurum iletişiminde ve ailelerle olan ilişkimizde bu ilkeleri merkeze alırız.'},
    values: keyed(aboutContent.values, 'value'),
    facilitySection: {eyebrow: aboutContent.facility.eyebrow, title: aboutContent.facility.title, description: aboutContent.facility.description},
    facilityVisuals: [], emptyVisualsMessage: 'Merkezimize ait güncel fotoğraflar yakında eklenecektir.',
    seo: {title: 'Hakkımızda', description: "Özel Büyük Adım Eğitim ve Rehabilitasyon Merkezi'nin yaklaşımı, değerleri ve aile odaklı çalışma anlayışı."},
  })
  await client.createOrReplace({_id: 'servicesPage', _type: 'servicesPage', introTitle: 'İhtiyaca göre şekillenen destek alanları.', introDescription: 'Kurumda sunulan hizmetlerin kapsamını inceleyebilir, size uygun seçenekler için bizimle iletişime geçebilirsiniz.', emptyMessage: 'Yayınlanmış bir hizmet bulunmuyor.', seo: {title: 'Hizmetler', description: "Özel Büyük Adım'ın özel eğitim, otizm desteği, fizyoterapi ve rehabilitasyon hizmet alanları."}})
  await client.createOrReplace({_id: 'teamPage', _type: 'teamPage', introTitle: 'Aynı hedef için birlikte çalışan bir ekip.', introDescription: 'Kurumumuzun yönetim, uzman ve destek kadrosunu inceleyebilirsiniz.', emptyMessage: 'Kadro bilgileri kurum yetkilileri tarafından güncellenmektedir.', seo: {title: 'Kadromuz', description: "Özel Büyük Adım'ın yönetim, uzman ve çalışma kadrosu."}})
  await client.patch('siteSettings').set({globalCta: {title: 'Sorularınız için yanınızdayız.', phoneLabel: 'Hemen Arayın', callbackLabel: 'Sizi Arayalım', whatsappLabel: 'WhatsApp üzerinden iletişim'}}).commit()
}

async function main() {
  console.log(commit ? 'COMMIT: Kurumsal içerikler production veri kümesine yazılacak.' : 'DRY RUN: Kurumsal içerikler yalnızca karşılaştırılacak.')
  const serviceIds = await migrateServices()
  await migrateTeamGroups()
  await migrateHomePage(serviceIds)
  await migratePageSingletons()
  console.log(JSON.stringify({services: services.length, teamGroups: teamGroups.length, publishedTeamMembers: 0, removedLegacyMockMemberIds, singletons: ['homePage', 'aboutPage', 'servicesPage', 'teamPage'], globalCtaPatched: true}, null, 2))
  console.log(commit ? 'Kurumsal içerik aktarımı tamamlandı.' : 'Dry-run tamamlandı; hiçbir belge değiştirilmedi.')
}

main().catch((error) => {console.error(error); process.exitCode = 1})
