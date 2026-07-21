"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { ResolvedSiteSettings } from "@/sanity/lib/settings";
import { Icon } from "@/components/ui/icon";

export function MobileContactBar({settings}: {settings: ResolvedSiteSettings}) {
  const pathname = usePathname();

  return <MobileContactBarContent key={pathname} isHomePage={pathname === "/"} settings={settings} />;
}

function MobileContactBarContent({ isHomePage, settings }: { isHomePage: boolean; settings: ResolvedSiteSettings }) {
  const [hasPassedHomeHero, setHasPassedHomeHero] = useState(false);
  const isVisible = !isHomePage || hasPassedHomeHero;

  useEffect(() => {
    if (!isHomePage) return;

    const hero = document.querySelector<HTMLElement>("[data-home-hero]");
    if (!hero) return;

    const updateVisibility = () => {
      setHasPassedHomeHero(hero.getBoundingClientRect().bottom <= 0);
    };
    const animationFrame = window.requestAnimationFrame(updateVisibility);
    const observer = new IntersectionObserver(updateVisibility, { threshold: 0 });
    observer.observe(hero);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
    };
  }, [isHomePage]);

  return (
    <aside
      data-testid="mobile-contact-bar"
      className={`navigation-surface mobile-contact-bar fixed inset-x-3 z-50 p-2 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none md:hidden ${isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
      aria-label="Hızlı iletişim"
      aria-hidden={!isVisible}
      inert={!isVisible}
    >
      <div className="grid grid-cols-3 gap-1">
        <a href={settings.phoneHref || "/iletisim"} tabIndex={isVisible ? 0 : -1} className="focus-ring group flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[0.65rem] font-extrabold text-brand-dark transition-colors hover:bg-white/60">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/80 bg-white/60 shadow-[0_4px_12px_rgba(0,76,94,0.08)] transition-transform group-hover:-translate-y-0.5"><Icon name="phone" className="h-3.5 w-3.5" /></span>
          Ara
        </a>
        <a href={settings.whatsappHref || "/iletisim"} target={settings.whatsappHref ? "_blank" : undefined} rel={settings.whatsappHref ? "noreferrer" : undefined} tabIndex={isVisible ? 0 : -1} className="focus-ring group flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[0.65rem] font-extrabold text-brand-dark transition-colors hover:bg-white/60">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_5px_14px_rgba(37,211,102,0.28)] transition-transform group-hover:-translate-y-0.5"><Icon name="whatsapp" className="h-3.5 w-3.5" /></span>
          WhatsApp
        </a>
        <a href={settings.mapsHref} target="_blank" rel="noreferrer" tabIndex={isVisible ? 0 : -1} className="focus-ring group flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[0.65rem] font-extrabold text-brand-dark transition-colors hover:bg-white/60">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/80 bg-white/60 shadow-[0_4px_12px_rgba(0,76,94,0.08)] transition-transform group-hover:-translate-y-0.5"><Icon name="map" className="h-3.5 w-3.5" /></span>
          Yol Tarifi
        </a>
      </div>
    </aside>
  );
}
