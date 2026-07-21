import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2026-07-21'})

type ValidationResult = {
  posts: number
  postsMissingCategory: string[]
  categories: number
  albums: number
  galleryItems: number
  galleryItemsMissingAlbum: string[]
  galleryItemsMissingAsset: string[]
  siteSettings: number
  blogPage: number
  galleryPage: number
  contactPage: number
  activeChannelTypes: string[]
  hasLocation: boolean
  callTimeCount: number
  topicCount: number
}

async function main() {
  const result = await client.fetch<ValidationResult>(`{
    "posts": count(*[_type == "post" && _id match "post-legacy-*"]),
    "postsMissingCategory": *[_type == "post" && _id match "post-legacy-*" && !defined(categoryRef._ref)].slug.current,
    "categories": count(*[_type == "postCategory" && status == "active"]),
    "albums": count(*[_type == "galleryAlbum" && status == "active"]),
    "galleryItems": count(*[_type == "galleryItem" && status == "active"]),
    "galleryItemsMissingAlbum": *[_type == "galleryItem" && status == "active" && !defined(album._ref)].title,
    "galleryItemsMissingAsset": *[_type == "galleryItem" && status == "active" && !defined(image.asset._ref)].title,
    "siteSettings": count(*[_id == "siteSettings"]),
    "blogPage": count(*[_id == "blogPage"]),
    "galleryPage": count(*[_id == "galleryPage"]),
    "contactPage": count(*[_id == "contactPage"]),
    "activeChannelTypes": *[_id == "siteSettings"][0].contactChannels[status == "active"].type,
    "hasLocation": defined(*[_id == "siteSettings"][0].location.address),
    "callTimeCount": count(*[_id == "contactPage"][0].callTimeOptions),
    "topicCount": count(*[_id == "contactPage"][0].topicOptions)
  }`)

  const failures: string[] = []
  if (result.posts !== 6) failures.push(`Blog yazısı 6 yerine ${result.posts}`)
  if (result.postsMissingCategory.length) failures.push(`Kategori referansı eksik: ${result.postsMissingCategory.join(', ')}`)
  if (result.categories !== 4) failures.push(`Aktif kategori 4 yerine ${result.categories}`)
  if (result.albums !== 4) failures.push(`Aktif albüm 4 yerine ${result.albums}`)
  if (result.galleryItems < 1) failures.push('Yayınlanmış galeri görseli bulunamadı')
  if (result.galleryItemsMissingAlbum.length) failures.push(`Albümü eksik görsel: ${result.galleryItemsMissingAlbum.join(', ')}`)
  if (result.galleryItemsMissingAsset.length) failures.push(`Asset eksik görsel: ${result.galleryItemsMissingAsset.join(', ')}`)
  if ([result.siteSettings, result.blogPage, result.galleryPage, result.contactPage].some((count) => count !== 1)) failures.push('Singleton belge sayılarından biri 1 değil')
  for (const requiredType of ['phone', 'whatsapp', 'email', 'instagram']) {
    if (!result.activeChannelTypes.includes(requiredType)) failures.push(`Aktif ${requiredType} kanalı bulunamadı`)
  }
  if (!result.hasLocation) failures.push('Kurum konumu eksik')
  if (result.callTimeCount < 1 || result.topicCount < 1) failures.push('Form seçenekleri eksik')

  console.log(JSON.stringify({...result, failures}, null, 2))
  if (failures.length) process.exitCode = 1
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
