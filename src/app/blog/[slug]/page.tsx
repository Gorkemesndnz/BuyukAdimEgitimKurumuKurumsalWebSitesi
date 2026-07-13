import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/blocks/contact-cta";
import { Icon } from "@/components/ui/icon";
import { articleModuleLoaders, articles } from "@/data/articles";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return articles.map((article) => ({ slug: article.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return article ? { title: article.title, description: article.excerpt } : {};
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  const loader = articleModuleLoaders[slug as keyof typeof articleModuleLoaders];
  if (!article || !loader) notFound();
  const { default: Content } = await loader();

  return (
    <>
      <section className="bg-sky pb-14 pt-36 sm:pb-20 sm:pt-40"><div className="container-page"><Link href="/blog" className="focus-ring inline-flex items-center gap-2 text-sm font-extrabold text-brand"><Icon name="arrow" className="h-4 w-4 rotate-180" />Blog&apos;a dön</Link><span className="mt-8 inline-flex rounded-full bg-white px-3 py-1 text-xs font-extrabold text-brand-dark">{article.category}</span><h1 className="mt-5 max-w-4xl text-4xl font-extrabold tracking-[-0.06em] text-ink sm:text-6xl">{article.title}</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-ink-soft">{article.excerpt}</p><div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-ink-soft"><span>{article.publishedAt}</span><span>{article.readingTime}</span><span>Son gözden geçirme: {article.reviewedAt}</span></div></div></section>
      <article className="container-page py-12 sm:py-16"><div className="prose mx-auto max-w-3xl"><Content /></div></article>
      <section className="bg-sand"><div className="container-page py-8 text-sm leading-7 text-ink-soft">Bu içerik genel bilgilendirme amacı taşır; tanı veya tedavi yerine geçmez. Güncel kişisel durumunuz için ilgili uzmanlar ve resmî kurumlarla iletişime geçiniz.</div></section>
      <ContactCta />
    </>
  );
}
