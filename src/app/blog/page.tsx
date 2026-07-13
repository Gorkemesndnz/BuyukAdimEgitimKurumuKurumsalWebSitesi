import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/blocks/page-intro";
import { Icon } from "@/components/ui/icon";
import { articles, articleCategories } from "@/data/articles";

export const metadata: Metadata = { title: "Blog", description: "Eğitim grupları, RAM süreci ve evde destek hakkında ailelere yönelik rehber yazılar." };

export default function BlogPage() {
  return (
    <>
      <PageIntro eyebrow="Blog & aile rehberi" title="Süreci anlamaya yardımcı, sade içerikler." description="Eğitim grupları, RAM süreci ve günlük hayatta destekleyici öneriler hakkında yazılar." />
      <section className="container-page section-space">
        <div className="flex flex-wrap gap-2">{articleCategories.map((category) => <span key={category} className="rounded-full border border-line bg-white px-4 py-2 text-xs font-extrabold text-brand-dark">{category}</span>)}</div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">{articles.map((article, index) => <Link key={article.slug} href={`/blog/${article.slug}`} className={`focus-ring group relative overflow-hidden rounded-[1.75rem] border border-line bg-white p-7 transition hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(0,93,115,.1)] ${index === 0 ? "md:col-span-2 md:grid md:grid-cols-[.9fr_1.1fr] md:gap-8" : ""}`}><div className={`absolute right-0 top-0 h-28 w-28 rounded-bl-[4rem] ${index === 0 ? "bg-brand" : "bg-sky"}`} /><div className={`relative flex h-14 w-14 items-center justify-center rounded-2xl ${index === 0 ? "bg-brand text-white" : "bg-sky text-brand"}`}><Icon name={article.category === "RAM Rehberi" ? "route" : article.category === "Evde Destek" ? "home" : "book"} className="h-7 w-7" /></div><div className={index === 0 ? "md:py-1" : ""}><div className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-xs font-bold text-brand"><span>{article.category}</span><span className="text-ink-soft">{article.readingTime}</span></div><h2 className="mt-3 text-2xl font-extrabold tracking-[-0.05em] text-ink">{article.title}</h2><p className="mt-3 max-w-xl text-sm leading-6 text-ink-soft">{article.excerpt}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-brand">Yazıyı oku <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span></div></Link>)}</div>
      </section>
      <section className="bg-sand"><div className="container-page py-9 text-sm leading-7 text-ink-soft">Blog yazıları genel bilgilendirme amaçlıdır; tanı, tedavi veya kişisel uzman değerlendirmesinin yerine geçmez. Yayın öncesinde içerikler kurumun onay sürecinden geçirilmelidir.</div></section>
    </>
  );
}
