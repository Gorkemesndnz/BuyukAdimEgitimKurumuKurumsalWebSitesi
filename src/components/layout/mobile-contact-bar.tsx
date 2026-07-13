import { siteConfig } from "@/data/site";
import { Icon } from "@/components/ui/icon";

export function MobileContactBar() {
  return (
    <aside className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 px-3 py-2 shadow-[0_-10px_30px_rgba(0,70,85,0.12)] backdrop-blur sm:hidden" aria-label="Hızlı iletişim">
      <div className="grid grid-cols-3 gap-2">
        <a href={siteConfig.phoneHref} className="focus-ring flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl text-[0.65rem] font-extrabold text-brand-dark"><Icon name="phone" className="h-4 w-4" />Ara</a>
        <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer" className="focus-ring flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl bg-brand text-[0.65rem] font-extrabold text-white"><Icon name="message" className="h-4 w-4" />WhatsApp</a>
        <a href={siteConfig.mapsHref} target="_blank" rel="noreferrer" className="focus-ring flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl text-[0.65rem] font-extrabold text-brand-dark"><Icon name="map" className="h-4 w-4" />Yol Tarifi</a>
      </div>
    </aside>
  );
}
