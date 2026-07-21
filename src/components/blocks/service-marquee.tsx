import type { ServiceSummary } from "@/sanity/lib/marketing";
import { ServiceCard } from "@/components/blocks/service-card";

type ServiceMarqueeProps = {
  services: ServiceSummary[];
};

export function ServiceMarquee({ services }: ServiceMarqueeProps) {
  return (
    <div className="service-marquee-viewport" aria-label="Hizmet alanları">
      <div className="service-marquee-track">
        <div className="service-marquee-group">
          {services.map((service) => <div key={service.slug} className="service-marquee-card"><ServiceCard service={service} /></div>)}
        </div>
        <div className="service-marquee-group" aria-hidden="true">
          {services.map((service) => <div key={`duplicate-${service.slug}`} className="service-marquee-card"><ServiceCard service={service} tabIndex={-1} ariaHidden /></div>)}
        </div>
      </div>
    </div>
  );
}
