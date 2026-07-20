import type { Metadata } from "next";
import { BlogArticleList } from "@/components/blocks/blog-article-list";
import { PageIntro } from "@/components/blocks/page-intro";
import { articleCategories, articles } from "@/data/articles";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Blog",
  description: "Eğitim grupları, RAM süreci ve evde destek hakkında ailelere yönelik rehber yazılar.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageIntro title="Süreci anlamaya yardımcı, sade içerikler." description="Eğitim grupları, RAM süreci ve günlük hayatta destekleyici öneriler hakkında yazılar." />
      <section className="container-page section-space">
        <BlogArticleList articles={articles} categories={articleCategories} />
      </section>
    </>
  );
}
