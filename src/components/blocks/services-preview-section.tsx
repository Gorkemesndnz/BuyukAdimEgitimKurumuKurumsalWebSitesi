import { services } from "@/data/content";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceMarquee } from "@/components/blocks/service-marquee";

export function ServicesPreviewSection() {
  return (
    <section className="container-page section-space">
      <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
        <SectionHeading eyebrow="Hizmet alanlarımız" title="Her gelişim yolculuğu kendine özgüdür." description="Kurumda sunulan destek alanlarını inceleyebilir, sizin için uygun süreci birlikte konuşabiliriz." />
        <ButtonLink href="/hizmetler" variant="secondary" icon>Tüm hizmetler</ButtonLink>
      </div>
      <ServiceMarquee services={services} />
    </section>
  );
}
