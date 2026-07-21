export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-07-21'

// Project ID and dataset name are public identifiers. The fallbacks allow the
// independently hosted Studio to work without Next.js' local .env.local file.
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'e0rofbxh'
