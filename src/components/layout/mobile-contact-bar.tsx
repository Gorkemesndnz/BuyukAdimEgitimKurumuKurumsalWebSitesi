import { siteConfig } from "@/data/site";
import { Icon } from "@/components/ui/icon";

export function MobileContactBar() {
  return (
    <aside className="navigation-surface mobile-contact-bar fixed inset-x-3 z-50 p-2 md:hidden" aria-label="Hızlı iletişim">
      <div className="grid grid-cols-3 gap-1">
        <a href={siteConfig.phoneHref} className="focus-ring group flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[0.65rem] font-extrabold text-brand-dark transition-colors hover:bg-white/60">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/80 bg-white/60 shadow-[0_4px_12px_rgba(0,76,94,0.08)] transition-transform group-hover:-translate-y-0.5"><Icon name="phone" className="h-3.5 w-3.5" /></span>
          Ara
        </a>
        <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer" className="focus-ring group flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[0.65rem] font-extrabold text-brand-dark transition-colors hover:bg-white/60">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_5px_14px_rgba(37,211,102,0.28)] transition-transform group-hover:-translate-y-0.5"><Icon name="whatsapp" className="h-3.5 w-3.5" /></span>
          WhatsApp
        </a>
        <a href={siteConfig.mapsHref} target="_blank" rel="noreferrer" className="focus-ring group flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[0.65rem] font-extrabold text-brand-dark transition-colors hover:bg-white/60">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/80 bg-white/60 shadow-[0_4px_12px_rgba(0,76,94,0.08)] transition-transform group-hover:-translate-y-0.5"><Icon name="map" className="h-3.5 w-3.5" /></span>
          Yol Tarifi
        </a>
      </div>
    </aside>
  );
}
