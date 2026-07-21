import {createHash} from 'node:crypto'
import {createReadStream} from 'node:fs'
import {readFile} from 'node:fs/promises'
import {basename, resolve, sep} from 'node:path'
import {markdownToPortableText} from '@portabletext/markdown'
import {getCliClient} from 'sanity/cli'
import {articles} from '../../src/data/articles'

type PortableItem = Record<string, any>

const root = process.cwd()
const commit = process.argv.includes('--commit')
const client = getCliClient({apiVersion: '2026-07-21'})
const uploadedAssets = new Map<string, string>()

function stableKey(...parts: Array<string | number>) {
  return createHash('sha1').update(parts.join(':')).digest('hex').slice(0, 12)
}

function stabilizeKeys(items: PortableItem[], slug: string) {
  return items.map((item, itemIndex) => {
    const next: PortableItem = {...item, _key: stableKey(slug, 'item', itemIndex, item._type)}
    const keyMap = new Map<string, string>()

    if (Array.isArray(item.markDefs)) {
      next.markDefs = item.markDefs.map((definition: PortableItem, definitionIndex: number) => {
        const key = stableKey(slug, 'mark', itemIndex, definitionIndex)
        if (definition._key) keyMap.set(definition._key, key)
        return {...definition, _key: key}
      })
    }

    if (Array.isArray(item.children)) {
      next.children = item.children.map((child: PortableItem, childIndex: number) => ({
        ...child,
        _key: stableKey(slug, 'span', itemIndex, childIndex),
        marks: Array.isArray(child.marks) ? child.marks.map((mark: string) => keyMap.get(mark) || mark) : [],
      }))
    }

    return next
  })
}

function resolvePublicAsset(source: string) {
  const relativePath = source.replace(/^\//, '')
  const publicRoot = resolve(root, 'public')
  const absolutePath = resolve(publicRoot, relativePath)

  if (absolutePath !== publicRoot && !absolutePath.startsWith(`${publicRoot}${sep}`)) {
    throw new Error(`Güvenli olmayan görsel yolu: ${source}`)
  }

  return absolutePath
}

async function uploadImage(source: string) {
  if (uploadedAssets.has(source)) return uploadedAssets.get(source)!
  const absolutePath = resolvePublicAsset(source)
  const asset = await client.assets.upload('image', createReadStream(absolutePath), {
    filename: basename(absolutePath),
  })
  uploadedAssets.set(source, asset._id)
  return asset._id
}

async function convertMarkdown(markdown: string, slug: string) {
  const items: PortableItem[] = []
  const imagePattern = /!\[([^\]]*)\]\(([^)]+)\)/g
  let cursor = 0
  let match: RegExpExecArray | null

  while ((match = imagePattern.exec(markdown))) {
    const beforeImage = markdown.slice(cursor, match.index).trim()
    if (beforeImage) items.push(...(markdownToPortableText(beforeImage) as PortableItem[]))

    const [, alt, source] = match
    const articleImage: PortableItem = {
      _type: 'articleImage',
      alt: alt || 'Blog yazısı görseli',
      size: 'normal',
    }

    if (commit) {
      articleImage.image = {
        _type: 'image',
        asset: {_type: 'reference', _ref: await uploadImage(source)},
      }
    } else {
      articleImage._migrationAsset = resolvePublicAsset(source)
    }

    items.push(articleImage)
    cursor = match.index + match[0].length
  }

  const remaining = markdown.slice(cursor).trim()
  if (remaining) items.push(...(markdownToPortableText(remaining) as PortableItem[]))

  return stabilizeKeys(items, slug)
}

async function buildDocument(article: (typeof articles)[number], categoryId?: string) {
  const sourcePath = `src/content/articles/${article.slug}.mdx`
  const markdown = await readFile(resolve(root, sourcePath), 'utf8')
  const body = await convertMarkdown(markdown, article.slug)
  const coverImage = article.cover.src && commit
    ? {
        _type: 'image',
        alt: article.cover.alt,
        asset: {_type: 'reference', _ref: await uploadImage(article.cover.src)},
      }
    : undefined

  return {
    _id: `post-legacy-${article.slug}`,
    _type: 'post',
    title: article.title,
    slug: {_type: 'slug', current: article.slug},
    excerpt: article.excerpt,
    category: article.category,
    ...(categoryId ? {categoryRef: {_type: 'reference', _ref: categoryId}} : {}),
    publishedAt: `${article.publishedAt}T09:00:00.000Z`,
    reviewedAt: article.reviewedAt,
    coverTone: article.cover.tone,
    ...(coverImage ? {coverImage} : {}),
    body,
    featured: article.slug === articles[0]?.slug,
    sourcePath,
    seo: {title: article.title, description: article.excerpt},
  }
}

async function main() {
  const categories = await client.fetch<Array<{_id: string; legacyKey: string}>>(
    '*[_type == "postCategory" && defined(legacyKey)]{_id, legacyKey}',
  )
  const categoryIds = new Map(categories.map((category) => [category.legacyKey, category._id]))
  const documents = []
  for (const article of articles) documents.push(await buildDocument(article, categoryIds.get(article.category)))

  if (!commit) {
    console.log(`DRY RUN: ${documents.length} yazı dönüştürüldü; Sanity'ye yazılmadı.`)
    for (const document of documents) {
      console.log(`- ${document.slug.current}: ${document.body.length} içerik bloğu`)
    }
    return
  }

  for (const document of documents) {
    await client.createOrReplace(document)
    console.log(`Aktarıldı: ${document.slug.current}`)
  }

  console.log(`Tamamlandı: ${documents.length} yazı ve ${uploadedAssets.size} benzersiz görsel işlendi.`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
