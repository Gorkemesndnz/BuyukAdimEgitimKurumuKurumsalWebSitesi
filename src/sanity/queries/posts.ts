import {defineQuery} from 'next-sanity'

const postCardFields = /* groq */ `
  _id,
  _updatedAt,
  title,
  "slug": slug.current,
  excerpt,
  "category": {
    "id": categoryRef->_id,
    "title": coalesce(categoryRef->title, category, "Genel"),
    "slug": categoryRef->slug.current
  },
  publishedAt,
  reviewedAt,
  featured,
  coverTone,
  "cover": {
    "src": coverImage.asset->url,
    "alt": coalesce(coverImage.alt, title),
    "tone": coalesce(coverTone, "aqua")
  },
  "plainText": pt::text(body),
  "video": body[_type == "articleVideo"][0]{youtubeId, title, caption}
`

export const POSTS_QUERY = defineQuery(/* groq */ `
  *[_type == "post" && defined(slug.current) && defined(publishedAt)]
  | order(featured desc, publishedAt desc) {
    ${postCardFields}
  }
`)

export const POST_QUERY = defineQuery(/* groq */ `
  *[_type == "post" && slug.current == $slug][0] {
    ${postCardFields},
    body[]{
      ...,
      _type == "articleImage" => {
        ...,
        image{
          ...,
          asset->{_id, url, metadata{lqip, dimensions{width, height, aspectRatio}}}
        }
      },
      _type == "articleGallery" => {
        ...,
        images[]{
          ...,
          asset->{_id, url, metadata{lqip, dimensions{width, height, aspectRatio}}}
        }
      }
    },
    seo{
      title,
      description,
      image{asset->, alt}
    }
  }
`)

export const POST_SLUGS_QUERY = defineQuery(/* groq */ `
  *[_type == "post" && defined(slug.current) && defined(publishedAt)]{
    "slug": slug.current
  }
`)

export const POST_CATEGORIES_QUERY = defineQuery(/* groq */ `
  *[_type == "postCategory" && status != "archived" && defined(slug.current)]
  | order(order asc, title asc){
    _id,
    title,
    description,
    "slug": slug.current,
    "order": coalesce(order, 0),
    "postCount": count(*[_type == "post" && categoryRef._ref == ^._id && defined(publishedAt)])
  }
`)
