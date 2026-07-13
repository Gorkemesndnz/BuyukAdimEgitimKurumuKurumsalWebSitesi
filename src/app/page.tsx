import Link from "next/link";
import { ContactCta } from "@/components/blocks/contact-cta";
import { FaqList } from "@/components/blocks/faq-list";
import { GalleryCard } from "@/components/blocks/gallery-card";
import { HeroCarousel } from "@/components/blocks/hero-carousel";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";
import { GalleryCard as GalleryCardType } from "@/components/blocks/gallery-card";
import { ServicesPreviewSection } from "@/components/blocks/services-preview-section";
import { TeamCard } from "@/components/blocks/team-card";
import { articles } from "@/data/articles";
import { faqs, galleryItems, processSteps, reasons, teamMembers } from "@/data/content";
import { siteConfig } from "@/data/site";

export default function HomePage() {
  const management = teamMembers.filter((member) => member.category === "Yönetim Kadromuz").slice(0, 2);
  return (
    <>
      <HeroCarousel />

      <section className="container-page relative z-10 -mt-6 grid gap-3 sm:grid-cols-3">
        {[
          ["Bireye özel", "Gelişim yolculuğunu bireysel hedeflerle ele alırız.", "heart"],
          ["Aileyle birlikte", "Açık iletişimi ve iş birliğini önemseriz.", "users"],
          ["Kolay ulaşım", "Bize telefon, WhatsApp ve harita üzerinden ulaşın.", "map"],
        ].map(([title, description, icon]) => <div key={title} className="flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-[0_12px_30px_rgba(0,93,115,0.08)]"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky text-brand"><Icon name={icon as "heart" | "users" | "map"} className="h-5 w-5" /></span><div><h2 className="font-extrabold tracking-[-0.03em] text-ink">{title}</h2><p className="mt-1 text-sm leading-5 text-ink-soft">{description}</p></div></div>)}
      </section>

      <ServicesPreviewSection />

      <section className="bg-sand">
        <div className="container-page section-space grid gap-10 lg:grid-cols-[.82fr_1.18fr] lg:items-center">
          <SectionHeading eyebrow="İlk adımda ne yapmalıyım?" title="Süreci birlikte, sade biçimde konuşalım." description="Ailelerin ilk sorularını dikkatle dinlemek ve doğru yönlendirmeyi birlikte değerlendirmek için buradayız." />
          <div className="grid gap-4">
            {processSteps.map((step) => <article key={step.number} className="flex gap-5 rounded-2xl border border-brand/10 bg-white p-5"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-sm font-extrabold text-white">{step.number}</span><div><div className="flex items-center gap-2"><Icon name={step.icon} className="h-4 w-4 text-brand" /><h3 className="font-extrabold text-ink">{step.title}</h3></div><p className="mt-2 text-sm leading-6 text-ink-soft">{step.description}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className="container-page section-space">
        <div className="grid gap-10 lg:grid-cols-[1fr_.95fr] lg:items-center">
          <div className="relative min-h-80 overflow-hidden rounded-[2rem] bg-brand p-8 text-white sm:p-10">
            <div className="absolute -right-14 -top-14 h-64 w-64 rounded-full border-[2.3rem] border-white/12" />
            <div className="absolute bottom-0 left-0 h-36 w-36 dot-grid opacity-30" />
            <Icon name="heart" className="absolute bottom-10 right-10 h-28 w-28 text-white/25" />
            <span className="relative text-xs font-extrabold uppercase tracking-[0.13em] text-white/80">Özel Büyük Adım yaklaşımı</span>
            <blockquote className="relative mt-7 max-w-md text-3xl font-extrabold leading-tight tracking-[-0.05em]">“Her bireyin güçlü yönlerini fark ederek, ailelerle birlikte ilerliyoruz.”</blockquote>
            <p className="relative mt-6 text-sm text-white/75">Yönetim Kadromuz</p>
          </div>
          <div>
            <SectionHeading eyebrow="Neden Büyük Adım?" title="Güvene dayalı, destekleyici bir süreç." description="Kurum kimliğimizi; bireye saygı, uzmanlık ve aileyle iletişim ilkeleri şekillendirir." />
            <div className="mt-7 grid gap-3 sm:grid-cols-2">{reasons.map((reason) => <article key={reason.title} className="rounded-2xl border border-line bg-white p-5"><Icon name={reason.icon} className="h-6 w-6 text-brand" /><h3 className="mt-4 font-extrabold text-ink">{reason.title}</h3><p className="mt-2 text-sm leading-6 text-ink-soft">{reason.description}</p></article>)}</div>
          </div>
        </div>
      </section>

      <section className="bg-sky">
        <div className="container-page section-space">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><SectionHeading eyebrow="Kadromuz" title="Yönetimden uzman ekibe, aynı hedef için birlikteyiz." description="Yönetim, uzman kadro ve çalışma arkadaşlarımızı kurumumuzda aynı çatı altında tanıyın." /><ButtonLink href="/kadromuz" variant="secondary" icon>Tüm kadromuz</ButtonLink></div>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">{management.map((member, index) => <TeamCard key={`${member.name}-${index}`} member={member} featured />)}</div>
        </div>
      </section>

      <section className="container-page section-space">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end"><SectionHeading eyebrow="Kurumdan kareler" title="Sıcak, düzenli ve öğrenmeye açık alanlar." description="Gerçek kurum fotoğrafları teslim edildiğinde bu alanlar sınıflar, etkinlikler ve merkez ortamıyla güncellenecek." /><ButtonLink href="/galeri" variant="secondary" icon>Galeriyi inceleyin</ButtonLink></div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{galleryItems.slice(0, 4).map((item, index) => <GalleryCard key={item.title} item={item} large={index === 0} />)}</div>
      </section>

      <section className="bg-sand">
        <div className="container-page section-space">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end"><SectionHeading eyebrow="Blog & aile rehberi" title="Süreci anlamanıza yardımcı olacak yazılar." description="Eğitim grupları, RAM süreci ve günlük yaşamı destekleyen konularda anlaşılır içerikler." /><ButtonLink href="/blog" variant="secondary" icon>Tüm yazılar</ButtonLink></div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">{articles.slice(0, 3).map((article) => <Link key={article.slug} href={`/blog/${article.slug}`} className="focus-ring group rounded-[1.5rem] border border-brand/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"><span className="rounded-full bg-sky px-3 py-1 text-xs font-extrabold text-brand-dark">{article.category}</span><h3 className="mt-5 text-xl font-extrabold tracking-[-0.04em] text-ink">{article.title}</h3><p className="mt-3 text-sm leading-6 text-ink-soft">{article.excerpt}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-brand">Yazıyı oku <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span></Link>)}</div>
        </div>
      </section>

      <section className="container-page section-space grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
        <SectionHeading eyebrow="Sıkça sorulanlar" title="Ailelerin ilk sorularına kısa yanıtlar." description="Daha fazla bilgi için dilediğiniz zaman telefon veya WhatsApp üzerinden bize ulaşabilirsiniz." />
        <FaqList items={faqs} />
      </section>

      <ContactCta />
    </>
  );
}
