import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { reasons } from "@/data/content";

export function HomeWhyUsSection() {
  return (
    <section className="container-page section-space">
      <div className="grid gap-10 lg:grid-cols-[1fr_.95fr] lg:items-center">
        <div className="relative min-h-80 overflow-hidden rounded-[2rem] bg-brand p-8 text-white sm:p-10">
          <div className="absolute -right-14 -top-14 h-64 w-64 rounded-full border-[2.3rem] border-white/12" />
          <div className="dot-grid absolute bottom-0 left-0 h-36 w-36 opacity-30" />
          <Icon name="heart" className="absolute bottom-10 right-10 h-28 w-28 text-white/25" />
          <span className="relative text-xs font-extrabold uppercase tracking-[0.13em] text-white/80">
            Özel Büyük Adım yaklaşımı
          </span>
          <blockquote className="relative mt-7 max-w-md text-3xl font-extrabold leading-tight tracking-[-0.05em]">
            “Her bireyin güçlü yönlerini fark ederek, ailelerle birlikte ilerliyoruz.”
          </blockquote>
          <p className="relative mt-6 text-sm text-white/75">Yönetim Kadromuz</p>
        </div>

        <div>
          <SectionHeading
            eyebrow="Neden Büyük Adım?"
            title="Güvene dayalı, destekleyici bir süreç."
            description="Kurum kimliğimizi; bireye saygı, uzmanlık ve aileyle iletişim ilkeleri şekillendirir."
          />
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {reasons.map((reason) => (
              <article key={reason.title} className="rounded-2xl border border-line bg-white p-5">
                <Icon name={reason.icon} className="h-6 w-6 text-brand" />
                <h3 className="mt-4 font-extrabold text-ink">{reason.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{reason.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
