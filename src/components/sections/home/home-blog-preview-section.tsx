import { ButtonLink } from "@/components/ui/button-link";
import { ArticleCard } from "@/components/blocks/article-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { articles } from "@/data/articles";

export function HomeBlogPreviewSection() {
  return (
    <section className="bg-sand">
      <div className="container-page section-space">
        <SectionHeading
          eyebrow="Blog & aile rehberi"
          title="Süreci anlamanıza yardımcı olacak yazılar."
          description="Eğitim grupları, RAM süreci ve günlük yaşamı destekleyen konularda anlaşılır içerikler."
          align="center"
        >
          <ButtonLink href="/blog" variant="secondary" icon>
            Tüm yazılar
          </ButtonLink>
        </SectionHeading>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {articles.slice(0, 3).map((article) => <ArticleCard key={article.slug} article={article} compact />)}
        </div>
      </div>
    </section>
  );
}
