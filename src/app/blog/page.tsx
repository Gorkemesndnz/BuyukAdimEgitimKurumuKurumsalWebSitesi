import type { Metadata } from "next";
import { ArticleCard } from "@/components/blocks/article-card";
import { PageIntro } from "@/components/blocks/page-intro";
import { articleCategories, articles } from "@/data/articles";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Blog",
  description: "Eğitim grupları, RAM süreci ve evde destek hakkında ailelere yönelik rehber yazılar.",
  path: "/blog",
});

export default function BlogPage() {
  const [featuredArticle, ...otherArticles] = articles;

  return (
    <>
      <PageIntro eyebrow="Blog & aile rehberi" title="Süreci anlamaya yardımcı, sade içerikler." description="Eğitim grupları, RAM süreci ve günlük hayatta destekleyici öneriler hakkında yazılar." />
      <section className="container-page section-space">
        <div className="flex flex-wrap gap-2" aria-label="Yazı kategorileri">
          {articleCategories.map((category) => <span key={category} className="rounded-full border border-line bg-white px-4 py-2 text-xs font-extrabold text-brand-dark">{category}</span>)}
        </div>
        {featuredArticle ? <div className="mt-8"><ArticleCard article={featuredArticle} featured /></div> : null}
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {otherArticles.map((article) => <ArticleCard key={article.slug} article={article} />)}
        </div>
      </section>
    </>
  );
}
