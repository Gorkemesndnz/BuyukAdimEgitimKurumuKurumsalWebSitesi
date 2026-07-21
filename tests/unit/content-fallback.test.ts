import {describe, expect, it} from 'vitest'
import {mergeContentWithFallback} from '@/sanity/lib/content-fallback'

describe('mergeContentWithFallback', () => {
  it('keeps nested SEO defaults when Sanity returns a partial object', () => {
    const fallback = {
      title: 'Fallback title',
      options: ['one'],
      seo: {title: 'Fallback SEO title', description: 'Fallback SEO description'},
    }

    expect(mergeContentWithFallback(fallback, {seo: {title: 'Edited title'}})).toEqual({
      title: 'Fallback title',
      options: ['one'],
      seo: {title: 'Edited title', description: 'Fallback SEO description'},
    })
  })

  it('does not replace a required fallback list with an empty draft list', () => {
    expect(mergeContentWithFallback({options: ['one']}, {options: []})).toEqual({options: ['one']})
  })
})
