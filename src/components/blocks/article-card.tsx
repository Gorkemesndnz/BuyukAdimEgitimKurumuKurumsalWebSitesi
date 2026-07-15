import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import type { ArticleMeta } from "@/data/articles";
import { formatTurkishDate } from "@/lib/date";
import { ArticleCover } from "./article-cover";

type ArticleCardProps = {
  article: ArticleMeta;
  featured?: boolean;
  compact?: boolean;
};

export function ArticleCard({ article, featured = false, compact = false }: ArticleCardProps) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className={`focus-ring group grid overflow-hidden rounded-[1.75rem] border border-line bg-white transition hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(0,93,115,.1)] ${featured ? "md:grid-cols-[.92fr_1.08fr]" : ""}`}
    >
      <ArticleCover article={article} className={`${featured ? "min-h-64 md:min-h-full" : compact ? "min-h-44" : "min-h-52"}`} priority={featured} />
      <div className={`${compact ? "p-5" : "p-6"} ${featured ? "md:p-8" : ""}`}>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-bold text-brand">
          <span>{article.readingTime}</span>
          <time dateTime={article.publishedAt} className="text-ink-soft">{formatTurkishDate(article.publishedAt)}</time>
        </div>
        <h2 className={`mt-3 font-extrabold tracking-[-0.05em] text-ink ${featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{article.title}</h2>
        <p className="mt-3 text-sm leading-6 text-ink-soft">{article.excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-brand">
          Yazıyı oku <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
