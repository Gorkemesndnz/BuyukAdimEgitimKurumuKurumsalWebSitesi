import { ServiceMarquee } from "@/components/blocks/service-marquee";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/services";

export function HomeServicesSection() {
  return (
    <section className="container-page section-space">
      <SectionHeading
        eyebrow="Hizmet alanlarımız"
        title="Her gelişim yolculuğu kendine özgüdür."
        description="Amasya'daki özel eğitim ve rehabilitasyon merkezimizde sunulan doğrulanmış hizmetleri inceleyebilir, ihtiyaçlarınıza uygun süreci birlikte konuşabilirsiniz."
        align="center"
      >
        <ButtonLink href="/hizmetler" variant="secondary" icon>
          Tüm hizmetler
        </ButtonLink>
      </SectionHeading>

      <ServiceMarquee services={services} />
    </section>
  );
}
