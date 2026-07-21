import {createReadStream} from 'node:fs'
import {resolve} from 'node:path'
import {getCliClient} from 'sanity/cli'
import {articles} from '../../src/data/articles'
import {galleryAlbums, galleryItems} from '../../src/data/gallery'
import {siteConfig} from '../../src/data/site'

const commit = process.argv.includes('--commit')
const client = getCliClient({apiVersion: '2026-07-21'})

const categoryDefinitions = [
  {legacyKey: 'RAM Rehberi', title: 'RAM Rehberi', slug: 'ram-rehberi', description: 'RAM başvurusu, değerlendirme ve yönlendirme sürecini açıklayan yazılar.', order: 0},
  {legacyKey: 'Eğitim Grupları', title: 'Eğitim Grupları', slug: 'egitim-gruplari', description: 'Gelişimsel farklılıklar ve eğitim programları hakkında bilgilendirici yazılar.', order: 1},
  {legacyKey: 'Evde Destek', title: 'Evde Destek', slug: 'evde-destek', description: 'Ailelerin günlük yaşamda uygulayabileceği destekleyici öneriler.', order: 2},
  {legacyKey: 'Kurumdan Haberler', title: 'Kurumdan Haberler', slug: 'kurumdan-haberler', description: 'Kurum etkinlikleri, duyurular ve güncel gelişmeler.', order: 3},
] as const

const albumSlugByLegacyId: Record<string, string> = {
  'album-etkinlik': 'etkinlik',
  'album-egitim': 'egitim',
  'album-rehabilitasyon': 'rehabilitasyon',
  'album-kurumdan': 'kurumdan',
}

async function upsertOrdinaryDocument(
  type: string,
  legacyKey: string,
  values: Record<string, unknown>,
) {
  const existing = await client.fetch<{_id: string} | null>(
    '*[_type == $type && legacyKey == $legacyKey][0]{_id}',
    {type, legacyKey},
  )

  if (!commit) return existing?._id || `dry-run:${type}:${legacyKey}`
  if (existing?._id) {
    await client.patch(existing._id).set(values).commit()
    return existing._id
  }

  const created = await client.create({_type: type, legacyKey, ...values})
  return created._id
}

async function ensureImageAsset() {
  const filename = 'coloring-activity.webp'
  const existing = await client.fetch<{_id: string} | null>(
    '*[_type == "sanity.imageAsset" && originalFilename == $filename][0]{_id}',
    {filename},
  )
  if (existing?._id || !commit) return existing?._id

  const path = resolve(process.cwd(), 'public', 'images', filename)
  const asset = await client.assets.upload('image', createReadStream(path), {filename})
  return asset._id
}

async function migrateCategories() {
  const categoryIds = new Map<string, string>()
  for (const category of categoryDefinitions) {
    const id = await upsertOrdinaryDocument('postCategory', category.legacyKey, {
      title: category.title,
      slug: {_type: 'slug', current: category.slug},
      description: category.description,
      order: category.order,
      status: 'active',
    })
    categoryIds.set(category.legacyKey, id)
  }

  if (commit) {
    for (const article of articles) {
      const categoryId = categoryIds.get(article.category)
      if (!categoryId) throw new Error(`Kategori eşleşmedi: ${article.category}`)
      const postId = `post-legacy-${article.slug}`
      await client.patch(postId).set({categoryRef: {_type: 'reference', _ref: categoryId}}).commit()
    }
  }

  return categoryIds
}

async function migratePageSingletons() {
  if (!commit) return
  await client.createOrReplace({
    _id: 'blogPage',
    _type: 'blogPage',
    introTitle: 'Süreci anlamaya yardımcı, sade içerikler.',
    introDescription: 'Eğitim grupları, RAM süreci ve günlük hayatta destekleyici öneriler hakkında yazılar.',
    allPostsLabel: 'Tüm yazılar',
    emptyMessage: 'Bu kategoride henüz yayınlanmış bir yazı bulunmuyor.',
    relatedEyebrow: 'Benzer içerikler',
    relatedTitle: 'Aile rehberinden devam edin.',
    sidebarTipLabel: 'Pratik uygulama',
    sidebarTip: 'Yazıdaki önerileri bir günlük rutine dönüştürmek için önce tek bir zaman aralığı seçin.',
    seo: {title: 'Blog', description: 'Eğitim grupları, RAM süreci ve evde destek hakkında ailelere yönelik rehber yazılar.'},
  })
  await client.createOrReplace({
    _id: 'galleryPage',
    _type: 'galleryPage',
    introTitle: 'Kurumdan kareler.',
    introDescription: 'Merkez ortamı, eğitim alanları ve etkinliklerden fotoğraflar bu alanda yer alır.',
    emptyMessage: 'Galerimize yeni fotoğraflar çok yakında eklenecek.',
    seo: {title: 'Galeri', description: "Özel Büyük Adım'ın merkez ortamı, eğitim alanları ve kurumdan kareleri."},
  })
  await client.createOrReplace({
    _id: 'contactPage',
    _type: 'contactPage',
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
  })
}

async function migrateGallery() {
  const albumIds = new Map<string, string>()
  for (const [index, album] of galleryAlbums.entries()) {
    const id = await upsertOrdinaryDocument('galleryAlbum', album.id, {
      title: album.title,
      slug: {_type: 'slug', current: albumSlugByLegacyId[album.id]},
      tag: album.tag,
      description: album.description,
      order: index,
      status: 'active',
    })
    albumIds.set(album.id, id)
  }

  const sourceItem = galleryItems.find((item) => item.image)
  if (!sourceItem) return
  const albumId = albumIds.get(sourceItem.albumId)
  if (!albumId) throw new Error(`Galeri albümü eşleşmedi: ${sourceItem.albumId}`)
  const assetId = await ensureImageAsset()

  const imageValues: Record<string, unknown> = {
    title: sourceItem.title,
    album: {_type: 'reference', _ref: albumId},
    description: 'Sanat ve etkinlik çalışmaları sırasında kullanılan renkli materyaller.',
    featured: true,
    order: 0,
    status: 'active',
  }
  if (assetId) {
    imageValues.image = {
      _type: 'image',
      alt: 'Boyama etkinliğinde çalışan çocukların elleri',
      asset: {_type: 'reference', _ref: assetId},
    }
  }
  await upsertOrdinaryDocument('galleryItem', sourceItem.id, imageValues)
}

async function migrateSettings() {
  if (!commit) return
  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    siteUrl: siteConfig.siteUrl,
    contactChannels: [
      {_key: 'phone-main', _type: 'contactChannel', type: 'phone', label: 'Telefon', value: siteConfig.phoneDisplay, displayText: siteConfig.phoneDisplay, isPrimary: true, status: 'active'},
      {_key: 'whatsapp-main', _type: 'contactChannel', type: 'whatsapp', label: 'WhatsApp', value: siteConfig.whatsappDisplay, displayText: siteConfig.whatsappDisplay, whatsappMessage: 'Merhaba, Büyük Adım hakkında bilgi almak istiyorum.', isPrimary: true, status: 'active'},
      {_key: 'instagram-main', _type: 'contactChannel', type: 'instagram', label: 'Instagram', value: siteConfig.instagramDisplay, displayText: siteConfig.instagramDisplay, isPrimary: true, status: 'active'},
      {_key: 'email-main', _type: 'contactChannel', type: 'email', label: 'E-posta', value: siteConfig.email, displayText: siteConfig.email, isPrimary: true, status: 'active'},
    ],
    location: {
      name: siteConfig.name,
      address: siteConfig.address,
      mapQuery: `${siteConfig.legalName} ${siteConfig.address}`,
      latitude: 40.663887,
      longitude: 35.847048,
    },
    workingHours: siteConfig.workingHours,
    founderName: siteConfig.founder,
    founderTitle: siteConfig.founderTitle,
    founderQuote: siteConfig.founderQuote,
    seo: {title: `${siteConfig.name} | Eğitim ve Rehabilitasyon Merkezi`, description: siteConfig.description},
  })
}

async function main() {
  console.log(commit ? 'COMMIT: İçerik Sanity production veri kümesine yazılacak.' : 'DRY RUN: Sanity verileri yalnızca okunacak.')
  await migrateCategories()
  await migrateGallery()
  await migratePageSingletons()
  await migrateSettings()
  const skippedPlaceholders = galleryItems.filter((item) => !item.image).map((item) => item.id)
  console.log(JSON.stringify({categories: categoryDefinitions.length, postsToLink: articles.length, albums: galleryAlbums.length, publishedGalleryItems: 1, skippedPlaceholders, singletons: ['blogPage', 'galleryPage', 'contactPage', 'siteSettings']}, null, 2))
  console.log(commit ? 'İçerik aktarımı tamamlandı.' : 'Dry-run tamamlandı; hiçbir belge değiştirilmedi.')
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
