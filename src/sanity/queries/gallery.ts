import {defineQuery} from 'next-sanity'

export const GALLERY_ALBUMS_QUERY = defineQuery(/* groq */ `
  *[_type == "galleryAlbum" && status != "archived" && defined(slug.current)]
  | order(order asc, title asc){
    _id,
    title,
    tag,
    description,
    "slug": slug.current,
    "order": coalesce(order, 0)
  }
`)

export const GALLERY_ITEMS_QUERY = defineQuery(/* groq */ `
  *[_type == "galleryItem" && status != "hidden" && defined(image.asset) && defined(album._ref)]
  | order(featured desc, order asc, _createdAt asc){
    _id,
    title,
    description,
    capturedAt,
    featured,
    "order": coalesce(order, 0),
    "albumId": album._ref,
    image{
      ...,
      asset->{_id, url, metadata{lqip, dimensions{width, height, aspectRatio}}}
    }
  }
`)
