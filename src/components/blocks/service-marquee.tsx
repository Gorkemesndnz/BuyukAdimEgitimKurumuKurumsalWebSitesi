import type { Service } from "@/data/services";
import { ServiceCard } from "@/components/blocks/service-card";
import styles from "./service-marquee.module.css";

type ServiceMarqueeProps = {
  services: Service[];
};

export function ServiceMarquee({ services }: ServiceMarqueeProps) {
  return (
    <div className={styles.viewport} aria-label="Hizmet alanları">
      <div className={styles.track}>
        <div className={styles.group}>
          {services.map((service) => <div key={service.slug} className={styles.card}><ServiceCard service={service} /></div>)}
        </div>
        <div className={styles.group} aria-hidden="true">
          {services.map((service) => <div key={`duplicate-${service.slug}`} className={styles.card}><ServiceCard service={service} tabIndex={-1} ariaHidden /></div>)}
        </div>
      </div>
    </div>
  );
}
