import Image from 'next/image'
import Link from 'next/link'
import {PortableText, type PortableTextComponents, type PortableTextBlock} from 'next-sanity'
import {ArticleVideo} from './article-video'
import {resolveSafeUrl} from '@/lib/safe-url'

type Asset = {
  url?: string
  metadata?: {dimensions?: {width?: number; height?: number; aspectRatio?: number}}
}

type ArticleImageValue = {
  image?: {asset?: Asset}
  alt?: string
  caption?: string
  size?: 'normal' | 'wide'
}

const components: PortableTextComponents = {
  block: {
    h2: ({children}) => <h2>{children}</h2>,
    h3: ({children}) => <h3>{children}</h3>,
    normal: ({children}) => <p>{children}</p>,
    blockquote: ({children}) => <blockquote>{children}</blockquote>,
  },
  list: {
    bullet: ({children}) => <ul>{children}</ul>,
    number: ({children}) => <ol>{children}</ol>,
  },
  marks: {
    link: ({children, value}) => {
      const href = resolveSafeUrl(value?.href, {allow: ['internal', 'https']})
      if (!href) return <span>{children}</span>
      const external = href.startsWith('https://')
      return (
        <a href={href} target={value?.openInNewTab ? '_blank' : undefined} rel={external ? 'noreferrer noopener' : undefined}>
          {children}
        </a>
      )
    },
  },
  types: {
    articleImage: ({value}: {value: ArticleImageValue}) => {
      const src = value.image?.asset?.url
      if (!src) return null
      const dimensions = value.image?.asset?.metadata?.dimensions
      return (
        <figure className={value.size === 'wide' ? 'not-prose -mx-4 my-10 sm:-mx-10' : 'not-prose my-8'}>
          <Image
            src={src}
            alt={value.alt || ''}
            width={dimensions?.width || 1200}
            height={dimensions?.height || 750}
            sizes="(min-width: 1024px) 760px, 100vw"
            className="h-auto w-full rounded-[1.5rem] object-cover"
          />
          {value.caption ? <figcaption className="mt-3 text-center text-sm font-medium text-ink-soft">{value.caption}</figcaption> : null}
        </figure>
      )
    },
    articleSteps: ({value}) => (
      <section className="not-prose my-10 rounded-[1.75rem] border border-line bg-sky/45 p-5 sm:p-7">
        <h2 className="heading-card text-ink">{value.title}</h2>
        {value.intro ? <p className="body-text-small mt-3 text-ink-soft">{value.intro}</p> : null}
        <ol className="mt-6 grid gap-4">
          {(value.steps || []).map((step: { _key?: string; title?: string; description?: string }, index: number) => (
            <li key={step._key || index} className="grid grid-cols-[2.5rem_1fr] gap-4 rounded-2xl bg-white p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand font-extrabold text-white">{index + 1}</span>
              <div><h3 className="font-extrabold text-ink">{step.title}</h3><p className="mt-1 text-sm leading-6 text-ink-soft">{step.description}</p></div>
            </li>
          ))}
        </ol>
      </section>
    ),
    articleCallout: ({value}) => {
      const tone = value.tone === 'warning' ? 'border-amber-300 bg-amber-50' : value.tone === 'tip' ? 'border-emerald-300 bg-emerald-50' : 'border-brand/25 bg-sky/55'
      return <aside className={`not-prose my-8 rounded-2xl border-l-4 p-5 ${tone}`}><h3 className="font-extrabold text-ink">{value.title}</h3><p className="mt-2 text-sm leading-7 text-ink-soft">{value.text}</p></aside>
    },
    articleQuote: ({value}) => <blockquote className="not-prose my-10 border-l-4 border-brand pl-6 text-xl font-bold leading-relaxed text-ink">“{value.quote}”{value.attribution ? <footer className="mt-3 text-sm font-bold text-ink-soft">— {value.attribution}</footer> : null}</blockquote>,
    articleVideo: ({value}) => <div className="not-prose my-10"><ArticleVideo video={{youtubeId: value.youtubeId, title: value.title, caption: value.caption}} /></div>,
    articleButton: ({value}) => {
      const href = resolveSafeUrl(value.href, {allow: ['internal', 'https']})
      if (!href) return null
      const external = href.startsWith('https://')
      return (
        <aside className="not-prose my-10 rounded-[1.5rem] bg-brand p-6 text-white">
          {value.description ? <p className="mb-4 max-w-xl font-bold text-white/80">{value.description}</p> : null}
          <Link href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="focus-ring inline-flex rounded-full bg-white px-5 py-3 text-sm font-extrabold text-brand">{value.label}</Link>
        </aside>
      )
    },
    articleGallery: ({value}) => (
      <section className="not-prose my-10">
        {value.title ? <h2 className="heading-card mb-5 text-ink">{value.title}</h2> : null}
        <div className="grid gap-4 sm:grid-cols-2">
          {(value.images || []).map((image: { _key?: string; alt?: string; caption?: string; asset?: Asset }, index: number) => {
            if (!image.asset?.url) return null
            const dimensions = image.asset.metadata?.dimensions
            return <figure key={image._key || index}><Image src={image.asset.url} alt={image.alt || ''} width={dimensions?.width || 900} height={dimensions?.height || 700} className="h-auto w-full rounded-2xl object-cover" />{image.caption ? <figcaption className="mt-2 text-sm text-ink-soft">{image.caption}</figcaption> : null}</figure>
          })}
        </div>
      </section>
    ),
  },
}

export function SanityArticleBody({value}: {value: PortableTextBlock[]}) {
  if (!Array.isArray(value) || value.length === 0) return null
  return <PortableText value={value} components={components} />
}
