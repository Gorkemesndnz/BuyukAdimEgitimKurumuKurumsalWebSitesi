import {getCliClient} from 'sanity/cli'
import {articles} from '../../src/data/articles'

const client = getCliClient({apiVersion: '2026-07-21'})

type ValidationDocument = {
  _id: string
  title: string
  slug: string
  bodyCount: number
  missingInlineImages: number
  hasCoverAsset: boolean
}

async function main() {
  const documents = await client.fetch<ValidationDocument[]>(`
    *[_type == "post" && _id match "post-legacy-*"]{
      _id,
      title,
      "slug": slug.current,
      "bodyCount": count(body),
      "missingInlineImages": count(body[_type == "articleImage" && !defined(image.asset._ref)]),
      "hasCoverAsset": defined(coverImage.asset._ref)
    }
  `)

  const expectedSlugs = new Set(articles.map((article) => article.slug))
  const actualSlugs = new Set(documents.map((document) => document.slug))
  const missing = [...expectedSlugs].filter((slug) => !actualSlugs.has(slug))
  const unexpected = [...actualSlugs].filter((slug) => !expectedSlugs.has(slug))
  const emptyBodies = documents.filter((document: {bodyCount: number}) => document.bodyCount === 0)
  const brokenImages = documents.filter((document: {missingInlineImages: number}) => document.missingInlineImages > 0)

  console.log(JSON.stringify({
    expected: expectedSlugs.size,
    actual: documents.length,
    missing,
    unexpected,
    emptyBodies: emptyBodies.map((document: {slug: string}) => document.slug),
    brokenImages: brokenImages.map((document: {slug: string}) => document.slug),
  }, null, 2))

  if (missing.length || unexpected.length || emptyBodies.length || brokenImages.length) process.exitCode = 1
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
