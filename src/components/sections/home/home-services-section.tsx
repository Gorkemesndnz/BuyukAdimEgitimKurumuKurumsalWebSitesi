import { ServiceMarquee } from "@/components/blocks/service-marquee";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import type { SectionContent, ServiceSummary } from "@/sanity/lib/marketing";

export function HomeServicesSection({copy, buttonLabel, services}: {copy: SectionContent; buttonLabel: string; services: ServiceSummary[]}) {
  if (!services.length) return null;
  return (
    <section className="container-page section-space">
      <SectionHeading
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        align="center"
      >
        <ButtonLink href="/hizmetler" variant="secondary" icon>
          {buttonLabel}
        </ButtonLink>
      </SectionHeading>

      <ServiceMarquee services={services} />
    </section>
  );
}
