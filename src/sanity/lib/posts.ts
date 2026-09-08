import type {PortableTextBlock} from 'next-sanity'
import {stegaClean} from '@sanity/client/stega'
import type {ArticleMeta} from '@/data/articles'
import {articleModuleLoaders, articles as staticArticles} from '@/data/articles'
import {client} from './client'
import {sanityFetch} from './live'
import {POST_CATEGORIES_QUERY, POST_QUERY, POSTS_QUERY, POST_SLUGS_QUERY} from '../queries/posts'

export type BlogCategorySummary = {
  id: string
  title: string
  slug: string
  description?: string
  order: number
  postCount: number
}

type SanityPostRecord = {
  _id: string
  _updatedAt: string
  title: string
  slug: string
  excerpt: string
  category: {id?: string; title: string; slug?: string}
  publishedAt: string
  reviewedAt?: string
  featured?: boolean
  cover?: ArticleMeta['cover']
  plainText?: string
  video?: ArticleMeta['video']
}

export type SanityPost = SanityPostRecord & {
  body: PortableTextBlock[]
  seo?: {
    title?: string
    description?: string
    image?: unknown
  }
}

function calculateReadingTime(text?: string) {
  const wordCount = text?.trim().split(/\s+/).filter(Boolean).length || 0
  return `${Math.max(1, Math.ceil(wordCount / 180))} dk okuma`
}

export function toCategorySlug(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ş/g, 's')
    .replace(/ç/g, 'c')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function normalizeStaticArticle(article: ArticleMeta): ArticleMeta {
  const categorySlug = article.categorySlug || toCategorySlug(article.category)
  return {...article, categorySlug, categoryId: article.categoryId || `legacy-${categorySlug}`}
}

export function sanityPostToArticleMeta(post: SanityPostRecord): ArticleMeta {
  const publishedAt = stegaClean(post.publishedAt)
  const reviewedAt = post.reviewedAt ? stegaClean(post.reviewedAt) : stegaClean(post._updatedAt || publishedAt).slice(0, 10)
  const cover = post.cover
    ? {
        ...post.cover,
        src: post.cover.src ? stegaClean(post.cover.src) : undefined,
        tone: stegaClean(post.cover.tone),
      }
    : {alt: post.title, tone: 'aqua' as const}

  return {
    slug: stegaClean(post.slug),
    title: post.title,
    excerpt: post.excerpt,
    category: post.category?.title || 'Genel',
    categoryId: post.category?.id ? stegaClean(post.category.id) : `legacy-${toCategorySlug(post.category?.title || 'Genel')}`,
    categorySlug: post.category?.slug ? stegaClean(post.category.slug) : toCategorySlug(post.category?.title || 'Genel'),
    publishedAt,
    reviewedAt,
    readingTime: calculateReadingTime(post.plainText),
    cover,
    video: post.video
      ? {...post.video, youtubeId: stegaClean(post.video.youtubeId)}
      : undefined,
  }
}

export async function getSanityPosts(): Promise<SanityPostRecord[]> {
  try {
    const {data} = await sanityFetch({query: POSTS_QUERY})
    return (data || []) as unknown as SanityPostRecord[] // stega-encoded strings (next-sanity 13.3+) no longer overlap our literal unions
  } catch {
    return []
  }
}

export async function getAllArticleMeta(): Promise<ArticleMeta[]> {
  const sanityPosts = await getSanityPosts()
  const sanityArticles = sanityPosts.map(sanityPostToArticleMeta)
  const sanitySlugs = new Set(sanityArticles.map((article) => article.slug))

  return [
    ...sanityArticles,
    ...staticArticles.filter((article) => !sanitySlugs.has(article.slug)).map(normalizeStaticArticle),
  ].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export async function getBlogCategories(articles?: ArticleMeta[]): Promise<BlogCategorySummary[]> {
  try {
    const {data} = await sanityFetch({query: POST_CATEGORIES_QUERY})
    const categories = ((data || []) as Array<{_id: string; title: string; slug: string; description?: string; order: number; postCount: number}>).map((category) => ({
      id: stegaClean(category._id),
      title: category.title,
      slug: stegaClean(category.slug),
      description: category.description,
      order: category.order,
      postCount: category.postCount,
    })) as BlogCategorySummary[]
    if (categories.length) return categories.filter((category) => category.postCount > 0)
  } catch {
    // Static content remains available during Sanity maintenance or migration.
  }

  const source = articles || staticArticles.map(normalizeStaticArticle)
  const categories = new Map<string, BlogCategorySummary>()

  for (const article of source) {
    const slug = article.categorySlug || toCategorySlug(article.category)
    const current = categories.get(slug)
    categories.set(slug, {
      id: article.categoryId || `legacy-${slug}`,
      title: article.category,
      slug,
      order: current?.order ?? 0,
      postCount: (current?.postCount ?? 0) + 1,
    })
  }

  return [...categories.values()]
}

export async function getSanityPost(slug: string): Promise<SanityPost | null> {
  try {
    const {data} = await sanityFetch({query: POST_QUERY, params: {slug}})
    return (data as SanityPost | null) || null
  } catch {
    return null
  }
}

export async function getAllPostSlugs() {
  let sanitySlugs: Array<{slug: string}> = []
  try {
    sanitySlugs = await client.withConfig({useCdn: false}).fetch(POST_SLUGS_QUERY)
  } catch {
    // MDX slugs keep static generation available while Sanity is unreachable.
  }
  const slugs = new Set<string>([
    ...sanitySlugs.map((item) => item.slug),
    ...Object.keys(articleModuleLoaders),
  ])

  return [...slugs]
}
