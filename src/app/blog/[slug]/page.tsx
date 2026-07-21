import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCover } from "@/components/blocks/article-cover";
import { ArticleVideo } from "@/components/blocks/article-video";
import { SanityArticleBody } from "@/components/blocks/sanity-article-body";
import { ContactCta } from "@/components/blocks/contact-cta";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/seo/json-ld";
import { articleModuleLoaders, articles } from "@/data/articles";
import { formatTurkishDate } from "@/lib/date";
import { createPageMetadata } from "@/lib/metadata";
import { SmartBackLink } from "@/components/navigation/smart-back-link";
import { getAllArticleMeta, getAllPostSlugs, getSanityPost, sanityPostToArticleMeta } from "@/sanity/lib/posts";
import { getBlogPageContent } from "@/sanity/lib/page-content";
import { getSiteSettings } from "@/sanity/lib/settings";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [sanityPost, site] = await Promise.all([getSanityPost(slug), getSiteSettings()]);
  const article = sanityPost ? sanityPostToArticleMeta(sanityPost) : articles.find((item) => item.slug === slug);
  return article
    ? createPageMetadata({
        title: sanityPost?.seo?.title || article.title,
        description: sanityPost?.seo?.description || article.excerpt,
        path: `/blog/${article.slug}`,
        image: article.cover.src,
        type: "article",
        site,
      })
    : {};
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const [sanityPost, pageContent, resolvedSite] = await Promise.all([getSanityPost(slug), getBlogPageContent(), getSiteSettings()]);
  const staticArticle = articles.find((item) => item.slug === slug);
  const article = sanityPost ? sanityPostToArticleMeta(sanityPost) : staticArticle;
  const loader = !sanityPost ? articleModuleLoaders[slug as keyof typeof articleModuleLoaders] : undefined;

  if (!article || (!sanityPost && !loader)) notFound();

  const Content = loader ? (await loader()).default : null;
  const allArticles = await getAllArticleMeta();
  const relatedArticles = allArticles
    .filter((item) => item.slug !== article.slug)
    .sort((a, b) => Number((b.categoryId || b.category) === (article.categoryId || article.category)) - Number((a.categoryId || a.category) === (article.categoryId || article.category)))
    .slice(0, 4);
  const articleUrl = `${resolvedSite.siteUrl}/blog/${article.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        datePublished: article.publishedAt,
        dateModified: article.reviewedAt,
        mainEntityOfPage: articleUrl,
        image: article.cover.src ? new URL(article.cover.src, resolvedSite.siteUrl).toString() : `${resolvedSite.siteUrl}/opengraph-image`,
        author: { "@type": "Organization", name: resolvedSite.legalName },
        publisher: { "@type": "Organization", name: resolvedSite.legalName, logo: { "@type": "ImageObject", url: resolvedSite.brand.brandIcon || resolvedSite.brand.primaryLogo || `${resolvedSite.siteUrl}/icon` } },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: resolvedSite.siteUrl },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${resolvedSite.siteUrl}/blog` },
          { "@type": "ListItem", position: 3, name: article.title, item: articleUrl },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <header className="bg-sky pb-10 pt-28 sm:pb-14 sm:pt-32">
        <div className="container-page grid gap-8 lg:grid-cols-[.94fr_1.06fr] lg:items-center">
          <div>
            <div className="mb-6"><SmartBackLink fallbackHref="/blog" fallbackLabel="tüm yazılara dön" /></div>
            <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-extrabold text-brand-dark">{article.category}</span>
            <h1 className="heading-page mt-4 max-w-4xl text-ink">{article.title}</h1>
            <p className="body-lead mt-4 max-w-2xl text-ink-soft">{article.excerpt}</p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-ink-soft">
              <time dateTime={article.publishedAt}>{formatTurkishDate(article.publishedAt)}</time>
              <span>{article.readingTime}</span>
              <span>Son gözden geçirme: <time dateTime={article.reviewedAt}>{formatTurkishDate(article.reviewedAt)}</time></span>
            </div>
          </div>
          <ArticleCover article={article} priority className="aspect-[16/10] rounded-[2rem] shadow-[0_18px_40px_rgba(0,93,115,0.15)] lg:aspect-[16/9]" />
        </div>
      </header>

      {!sanityPost && article.video ? (
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <ArticleVideo video={article.video} />
          </div>
        </div>
      ) : null}

      <article className="container-page py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,44rem)_20rem] lg:items-start xl:grid-cols-[minmax(0,1fr)_minmax(0,48rem)_22rem]">
          <div className="prose max-w-none lg:col-start-2">
            {sanityPost ? <SanityArticleBody value={sanityPost.body} /> : Content ? <Content /> : null}
          </div>
          <aside className="grid gap-4 lg:sticky lg:top-28 lg:col-start-3" aria-label="Benzer blog yazıları">
            <div className="rounded-2xl border border-line bg-white p-5">
              <span className="eyebrow">{pageContent.relatedEyebrow}</span>
              <h2 className="heading-card mt-3 text-ink">{pageContent.relatedTitle}</h2>
              <div className="mt-5 grid gap-3">
                {relatedArticles.map((relatedArticle) => (
                  <Link
                    key={relatedArticle.slug}
                    href={`/blog/${relatedArticle.slug}`}
                    className="focus-ring group grid grid-cols-[6rem_minmax(0,1fr)] gap-3 overflow-hidden rounded-2xl border border-line bg-sky/40 p-2 transition hover:border-brand/30 hover:bg-white"
                  >
                    <ArticleCover article={relatedArticle} className="h-full min-h-24 rounded-xl" showBadge={false} />
                    <div className="min-w-0 py-2 pr-2">
                      <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.1em] text-brand">{relatedArticle.category}</span>
                      <h3 className="heading-card mt-1 text-ink">{relatedArticle.title}</h3>
                      <div className="mt-2 flex items-center gap-2 text-xs font-bold text-ink-soft">
                        <Icon name="clock" className="h-4 w-4" />
                        <span>{relatedArticle.readingTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-brand p-5 text-white">
              <p className="text-sm font-bold text-white/70">{pageContent.sidebarTipLabel}</p>
              <p className="mt-2 text-lg font-extrabold tracking-[-0.03em]">{pageContent.sidebarTip}</p>
            </div>
          </aside>
        </div>
      </article>

      <ContactCta />
    </>
  );
}
