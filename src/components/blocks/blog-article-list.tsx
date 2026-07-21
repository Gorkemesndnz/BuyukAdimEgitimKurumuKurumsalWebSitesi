"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ArticleMeta } from "@/data/articles";
import type { BlogCategorySummary } from "@/sanity/lib/posts";
import { ArticleCard } from "./article-card";

type BlogArticleListProps = {
  articles: ArticleMeta[];
  categories: BlogCategorySummary[];
  allPostsLabel: string;
  emptyMessage: string;
};

export function BlogArticleList({ articles, categories, allPostsLabel, emptyMessage }: BlogArticleListProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedCategory = searchParams.get("konu");
  const selectedCategory = requestedCategory
    ? categories.find((category) => category.slug === requestedCategory || category.title === requestedCategory) || null
    : null;
  const filteredArticles = useMemo(
    () => (selectedCategory ? articles.filter((article) => (article.categorySlug || article.category) === selectedCategory.slug || article.category === selectedCategory.title) : articles),
    [articles, selectedCategory],
  );
  const [featuredArticle, ...otherArticles] = filteredArticles;

  const selectCategory = (category: string | null) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    if (category) nextParams.set("konu", category);
    else nextParams.delete("konu");
    const query = nextParams.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return (
    <>
      <div className="flex flex-wrap gap-2" aria-label="Yazı konuları">
        <button
          type="button"
          onClick={() => selectCategory(null)}
          aria-pressed={!selectedCategory}
          className={`focus-ring rounded-full border px-4 py-2 text-xs font-extrabold transition-colors ${!selectedCategory ? "border-brand bg-brand text-white" : "border-line bg-white text-brand-dark hover:border-brand/35 hover:bg-sky"}`}
        >
          {allPostsLabel}
        </button>
        {categories.map((category) => {
          const isSelected = category.slug === selectedCategory?.slug;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => selectCategory(category.slug)}
              aria-pressed={isSelected}
              className={`focus-ring rounded-full border px-4 py-2 text-xs font-extrabold transition-colors ${isSelected ? "border-brand bg-brand text-white" : "border-line bg-white text-brand-dark hover:border-brand/35 hover:bg-sky"}`}
            >
              {category.title}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {selectedCategory ? `${selectedCategory.title} konusunda ${filteredArticles.length} yazı gösteriliyor.` : `${filteredArticles.length} yazı gösteriliyor.`}
      </p>

      {featuredArticle ? <div className="mt-8"><ArticleCard article={featuredArticle} featured /></div> : null}
      {otherArticles.length ? (
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {otherArticles.map((article) => <ArticleCard key={article.slug} article={article} />)}
        </div>
      ) : null}
      {!featuredArticle ? <p className="mt-10 rounded-2xl border border-line bg-white p-6 text-center font-bold text-ink-soft">{emptyMessage}</p> : null}
    </>
  );
}
