import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { articles } from "@/data/articles";

export function HomeBlogPreviewSection() {
  return (
    <section className="bg-sand">
      <div className="container-page section-space">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Blog & aile rehberi"
            title="Süreci anlamanıza yardımcı olacak yazılar."
            description="Eğitim grupları, RAM süreci ve günlük yaşamı destekleyen konularda anlaşılır içerikler."
          />
          <ButtonLink href="/blog" variant="secondary" icon>
            Tüm yazılar
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {articles.slice(0, 3).map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="focus-ring group rounded-[1.5rem] border border-brand/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="rounded-full bg-sky px-3 py-1 text-xs font-extrabold text-brand-dark">
                {article.category}
              </span>
              <h3 className="mt-5 text-xl font-extrabold tracking-[-0.04em] text-ink">{article.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{article.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-brand">
                Yazıyı oku
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
