import {stegaClean} from '@sanity/client/stega'
import {galleryAlbums, galleryItems} from '@/data/gallery'
import {urlFor} from './image'
import {sanityFetch} from './live'
import {GALLERY_ALBUMS_QUERY, GALLERY_ITEMS_QUERY} from '../queries/gallery'

export type GalleryAlbumSummary = {
  id: string
  slug: string
  title: string
  tag: string
  description: string
  order: number
}

export type GalleryItemSummary = {
  id: string
  albumId: string
  title: string
  description?: string
  capturedAt?: string
  image: string
  imageAlt: string
  blurDataUrl?: string
  featured: boolean
  order: number
}

type RawGalleryItem = {
  _id: string
  albumId: string
  title: string
  description?: string
  capturedAt?: string
  featured?: boolean
  order?: number
  image?: {
    alt?: string
    asset?: {metadata?: {lqip?: string}}
    [key: string]: unknown
  }
}

const fallbackAlbums: GalleryAlbumSummary[] = galleryAlbums.map((album, index) => ({
  id: album.id,
  slug: album.id.replace(/^album-/, ''),
  title: album.title,
  tag: album.tag,
  description: album.description,
  order: index,
}))

const fallbackItems: GalleryItemSummary[] = galleryItems
  .filter((item): item is typeof item & {image: string} => Boolean(item.image))
  .map((item, index) => ({
    id: item.id,
    albumId: item.albumId,
    title: item.title,
    image: item.image,
    imageAlt: item.title,
    featured: index === 0,
    order: index,
  }))

export async function getGalleryContent(): Promise<{albums: GalleryAlbumSummary[]; items: GalleryItemSummary[]}> {
  try {
    const [{data: albumData}, {data: itemData}] = await Promise.all([
      sanityFetch({query: GALLERY_ALBUMS_QUERY}),
      sanityFetch({query: GALLERY_ITEMS_QUERY}),
    ])
    const albums = ((albumData || []) as Array<{_id: string; slug: string; title: string; tag: string; description: string; order: number}>).map((album) => ({
      id: stegaClean(album._id),
      slug: stegaClean(album.slug),
      title: album.title,
      tag: album.tag,
      description: album.description,
      order: album.order,
    })) as GalleryAlbumSummary[]
    const items = ((itemData || []) as RawGalleryItem[]).flatMap((item) => {
      if (!item.image?.asset) return []
      return [{
        id: stegaClean(item._id),
        albumId: stegaClean(item.albumId),
        title: item.title,
        description: item.description,
        capturedAt: item.capturedAt ? stegaClean(item.capturedAt) : undefined,
        image: urlFor(item.image).width(1600).height(1200).fit('crop').auto('format').url(),
        imageAlt: item.image.alt || item.title,
        blurDataUrl: item.image.asset.metadata?.lqip,
        featured: Boolean(item.featured),
        order: item.order || 0,
      }]
    })

    return albums.length ? {albums, items} : {albums: fallbackAlbums, items: fallbackItems}
  } catch {
    return {albums: fallbackAlbums, items: fallbackItems}
  }
}
