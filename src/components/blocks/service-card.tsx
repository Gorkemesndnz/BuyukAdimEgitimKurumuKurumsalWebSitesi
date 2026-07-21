import Link from "next/link";
import type { ServiceSummary } from "@/sanity/lib/marketing";
import { Icon } from "@/components/ui/icon";
import { ShineBorder } from "@/components/ui/shine-border";

const styles = {
  aqua: "bg-sky text-brand",
  sky: "bg-[#eaf3fb] text-[#27729d]",
  mint: "bg-mint text-[#28775e]",
  navy: "bg-[#edf0f8] text-[#405a91]",
};

const SHINE_COLORS = ["var(--color-brand-dark)", "var(--theme-accent-soft)", "var(--color-theme-on-dark)", "var(--color-brand)"];

type ServiceCardProps = {
  service: ServiceSummary;
  tabIndex?: number;
  ariaHidden?: boolean;
};

export function ServiceCard({ service, tabIndex, ariaHidden = false }: ServiceCardProps) {
  return (
    <Link href={`/hizmetler/${service.slug}`} tabIndex={tabIndex} aria-hidden={ariaHidden || undefined} className="focus-ring group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white p-6">
      <ShineBorder
        shineColor={SHINE_COLORS}
        duration={8}
        className="opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100"
      />
      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${styles[service.color]}`}><Icon name={service.icon} className="h-6 w-6" /></div>
      <h3 className="heading-card mt-6 text-ink">{service.shortTitle}</h3>
      <p className="body-text-small mt-3 text-ink-soft">{service.summary}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-brand group-hover:text-brand-dark">Detaylı bilgi <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
    </Link>
  );
}
