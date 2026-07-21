import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogArticleList } from "@/components/blocks/blog-article-list";
import { PageIntro } from "@/components/blocks/page-intro";
import { createPageMetadata } from "@/lib/metadata";
import { getAllArticleMeta, getBlogCategories } from "@/sanity/lib/posts";
import { getBlogPageContent } from "@/sanity/lib/page-content";
import { getSiteSettings } from "@/sanity/lib/settings";

export async function generateMetadata(): Promise<Metadata> {
  const [page, site] = await Promise.all([getBlogPageContent(), getSiteSettings()]);
  return createPageMetadata({title: page.seo?.title || "Blog", description: page.seo?.description || page.introDescription, path: "/blog", site});
}

export default async function BlogPage() {
  const [articles, page] = await Promise.all([getAllArticleMeta(), getBlogPageContent()]);
  const articleCategories = await getBlogCategories(articles);

  return (
    <>
      <PageIntro eyebrow={page.introEyebrow} title={page.introTitle} description={page.introDescription} />
      <section className="container-page section-space">
        <Suspense fallback={<p className="text-sm text-slate-600">Yazılar yükleniyor…</p>}>
          <BlogArticleList articles={articles} categories={articleCategories} allPostsLabel={page.allPostsLabel} emptyMessage={page.emptyMessage} />
        </Suspense>
      </section>
    </>
  );
}
