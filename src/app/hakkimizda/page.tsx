import type { Metadata } from "next";
import { ContactCta } from "@/components/blocks/contact-cta";
import { PageIntro } from "@/components/blocks/page-intro";
import { SectionHeading } from "@/components/ui/section-heading";
import { Icon } from "@/components/ui/icon";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "Özel Büyük Adım Eğitim ve Rehabilitasyon Merkezi'nin yaklaşımı, değerleri ve aile odaklı çalışma anlayışı.",
};

const values = [
  ["Bireye saygı", "Her bireyin farklı gelişim ritmine, güçlü yönlerine ve ihtiyaçlarına saygı duyarız.", "heart"],
  ["Açık iletişim", "Ailelerle süreci anlaşılır, düzenli ve karşılıklı iletişim içinde ele alırız.", "message"],
  ["Uzmanlık", "Eğitim ve rehabilitasyon yaklaşımımızı alan bilgisi ve güncel uygulamalarla şekillendiririz.", "sparkle"],
  ["Güven", "Destekleyici, saygılı ve güvenli bir öğrenme ortamı oluşturmaya özen gösteririz.", "shield"],
] as const;

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="Kurumumuz" title="Her adımda birlikte güçleniyoruz." description="Özel Büyük Adım; bireyin gelişimini, ailenin desteğini ve güvenli öğrenme ortamını birlikte önemseyen bir eğitim ve rehabilitasyon merkezidir." />

      <section className="container-page section-space grid gap-10 lg:grid-cols-[1.02fr_.98fr] lg:items-center">
        <div className="relative min-h-80 overflow-hidden rounded-[2rem] bg-brand p-8 text-white sm:p-10">
          <div className="absolute -right-14 -top-14 h-64 w-64 rounded-full border-[2.2rem] border-white/12" />
          <div className="absolute bottom-0 left-0 h-32 w-40 dot-grid opacity-30" />
          <Icon name="heart" className="absolute bottom-10 right-10 h-28 w-28 text-white/25" />
          <p className="relative text-xs font-extrabold uppercase tracking-[0.13em] text-white/75">Yaklaşımımız</p>
          <p className="relative mt-8 max-w-md text-3xl font-extrabold leading-tight tracking-[-0.05em]">Sevgi, sabır ve uzmanlığı aynı yolculukta buluşturmak.</p>
        </div>
        <div>
          <SectionHeading eyebrow="Biz kimiz?" title="Ailelerle kurulan bağ, eğitimin önemli bir parçasıdır." description="Eğitim ve rehabilitasyon yolculuğunu yalnızca hedefler üzerinden değil, bireyin ve ailenin bütünsel ihtiyaçlarını dikkate alarak ele alırız." />
          <div className="mt-7 grid gap-3"><p className="rounded-2xl border border-line bg-white p-5 text-sm leading-6 text-ink-soft">Kurumumuzda sunulan her destek alanı, gerçek ihtiyaçlar ve kurumun uzmanlık kapsamı doğrultusunda planlanır.</p><p className="rounded-2xl border border-line bg-white p-5 text-sm leading-6 text-ink-soft">Sayfamızdaki kurum bilgileri, kadro ve hizmet detayları yayından önce kurum yetkilileri tarafından teyit edilerek güncellenecektir.</p></div>
        </div>
      </section>

      <section className="bg-sky">
        <div className="container-page section-space">
          <SectionHeading eyebrow="Değerlerimiz" title="Yolumuzu belirleyen ilkeler." description="Tüm kurum iletişiminde ve ailelerle olan ilişkimizde bu ilkeleri merkeze alırız." align="center" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{values.map(([title, description, icon]) => <article key={title} className="rounded-[1.5rem] bg-white p-6"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white"><Icon name={icon} className="h-6 w-6" /></span><h2 className="mt-5 text-xl font-extrabold tracking-[-0.04em] text-ink">{title}</h2><p className="mt-3 text-sm leading-6 text-ink-soft">{description}</p></article>)}</div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
