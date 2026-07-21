"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { MobileQuickAction } from "@/sanity/lib/site-shell";
import { Icon } from "@/components/ui/icon";

export function MobileContactBar({actions}: {actions: MobileQuickAction[]}) {
  const pathname = usePathname();

  return <MobileContactBarContent key={pathname} isHomePage={pathname === "/"} actions={actions} />;
}

function MobileContactBarContent({ isHomePage, actions }: { isHomePage: boolean; actions: MobileQuickAction[] }) {
  const [hasPassedHomeHero, setHasPassedHomeHero] = useState(false);
  const barRef = useRef<HTMLElement>(null);
  const isVisible = !isHomePage || hasPassedHomeHero;

  useEffect(() => {
    if (!isHomePage) return;

    const hero = document.querySelector<HTMLElement>("[data-home-hero]");
    if (!hero) {
      barRef.current?.setAttribute("data-ready", "true");
      return;
    }

    const updateVisibility = () => {
      setHasPassedHomeHero(hero.getBoundingClientRect().bottom <= 0);
    };
    const animationFrame = window.requestAnimationFrame(updateVisibility);
    const observer = new IntersectionObserver(updateVisibility, { threshold: 0 });
    observer.observe(hero);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    barRef.current?.setAttribute("data-ready", "true");

    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
      window.removeEventListener("scroll", updateVisibility);
    };
  }, [isHomePage]);

  if (!actions.length) return null;

  const columns = actions.length === 1 ? "grid-cols-1" : actions.length === 2 ? "grid-cols-2" : "grid-cols-3";
  const iconNames = {phone: "phone", whatsapp: "whatsapp", directions: "map"} as const;

  return (
    <aside
      ref={barRef}
      data-testid="mobile-contact-bar"
      data-ready={isHomePage ? undefined : true}
      className={`navigation-surface mobile-contact-bar fixed inset-x-3 z-50 p-2 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none md:hidden ${isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
      aria-label="Hızlı iletişim"
      aria-hidden={!isVisible}
      inert={!isVisible}
    >
      <div className={`grid ${columns} gap-1`}>
        {actions.map((action) => <a key={action.key} href={action.href} target={action.external ? "_blank" : undefined} rel={action.external ? "noopener noreferrer" : undefined} tabIndex={isVisible ? 0 : -1} className="focus-ring group flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[0.65rem] font-extrabold text-brand-dark transition-colors hover:bg-white/60">
          <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-transform group-hover:-translate-y-0.5 ${action.type === "whatsapp" ? "bg-[#25D366] text-white shadow-[0_5px_14px_rgba(37,211,102,0.28)]" : "border border-white/80 bg-white/60 shadow-[0_4px_12px_var(--theme-shadow-soft)]"}`}><Icon name={iconNames[action.type]} className="h-3.5 w-3.5" /></span>
          {action.label}
        </a>)}
      </div>
    </aside>
  );
}
