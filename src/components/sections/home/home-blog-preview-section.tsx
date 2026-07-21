import { ButtonLink } from "@/components/ui/button-link";
import { ArticleCard } from "@/components/blocks/article-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ArticleMeta } from "@/data/articles";
import type { SectionContent } from "@/sanity/lib/marketing";

export function HomeBlogPreviewSection({articles, copy, buttonLabel}: {articles: ArticleMeta[]; copy: SectionContent; buttonLabel: string}) {
  if (!articles.length) return null;
  return (
    <section className="bg-sand">
      <div className="container-page section-space">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
          align="center"
        >
          <ButtonLink href="/blog" variant="secondary" icon>
            {buttonLabel}
          </ButtonLink>
        </SectionHeading>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {articles.slice(0, 3).map((article) => <ArticleCard key={article.slug} article={article} compact />)}
        </div>
      </div>
    </section>
  );
}
