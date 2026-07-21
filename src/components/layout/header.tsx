"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { navigation } from "@/data/site";
import type { ResolvedSiteSettings } from "@/sanity/lib/settings";
import { BrandMark } from "@/components/ui/brand-mark";
import { Icon } from "@/components/ui/icon";

export function Header({settings}: {settings: ResolvedSiteSettings}) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const openedWithKeyboardRef = useRef(false);

  const closeMenu = useCallback(() => setIsOpen(false), []);

  const toggleMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    // iOS can render a programmatically focused link as focus-visible after a touch.
    // The menu needs autofocus only for keyboard and assistive-technology activation.
    openedWithKeyboardRef.current = event.detail === 0;
    setIsOpen((value) => !value);
  };

  useEffect(() => {
    const timer = window.setTimeout(closeMenu);
    return () => window.clearTimeout(timer);
  }, [pathname, closeMenu]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    const shouldManageFocus = openedWithKeyboardRef.current;
    document.body.style.overflow = "hidden";
    const focusTimer = shouldManageFocus
      ? window.setTimeout(() => {
          dialogRef.current?.querySelector<HTMLElement>("[data-mobile-menu-link]")?.focus();
        })
      : undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])")];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      if (focusTimer !== undefined) window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (shouldManageFocus) menuButton?.focus();
    };
  }, [isOpen, closeMenu]);

  return (
    <header className={`fixed inset-x-0 top-0 px-3 pt-3 sm:px-5 sm:pt-4 ${isOpen ? "z-[70]" : "z-50"}`}>
      {isOpen ? <button type="button" tabIndex={-1} aria-label="Mobil menüyü kapat" className="fixed inset-0 bg-ink/35 backdrop-blur-[2px] md:hidden" onClick={closeMenu} /> : null}
      <div ref={dialogRef} role={isOpen ? "dialog" : undefined} aria-modal={isOpen ? "true" : undefined} aria-label={isOpen ? "Mobil menü" : undefined} className="relative">
      <div className="navigation-surface relative mx-auto grid min-h-[4.65rem] w-full max-w-[86rem] grid-cols-[1fr_auto] items-center gap-3 px-3 sm:px-5 md:grid-cols-[minmax(9rem,1fr)_auto_minmax(5rem,1fr)] md:gap-2 md:px-3 lg:grid-cols-[minmax(10rem,1fr)_auto_minmax(5rem,1fr)] lg:gap-3 lg:px-5">
        <div className="justify-self-start"><BrandMark responsive /></div>

        <nav className="hidden justify-self-center whitespace-nowrap rounded-full border border-white/65 bg-white/46 p-1 shadow-[0_5px_16px_rgba(0,76,94,0.05)] md:flex" aria-label="Ana menü">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link key={item.href} href={item.href} className={`focus-ring rounded-full px-1.5 py-2 text-xs font-bold transition-colors lg:px-3.5 lg:text-sm ${isActive ? "bg-white text-brand-dark shadow-[0_2px_10px_rgba(0,76,94,0.1)]" : "text-ink-soft hover:bg-white/80 hover:text-brand-dark"}`}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center justify-self-end gap-1 md:flex lg:gap-2">
          {settings.whatsappHref ? <a href={settings.whatsappHref} target="_blank" rel="noreferrer" className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_18px_rgba(37,211,102,0.28)] transition hover:-translate-y-0.5 hover:bg-[#1ebe5d] lg:h-11 lg:w-11" aria-label="WhatsApp üzerinden iletişim" title="WhatsApp">
            <Icon name="whatsapp" className="h-[1.1rem] w-[1.1rem]" />
          </a> : null}
          {settings.instagram ? (
            <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/60 text-[#b73580] shadow-[0_5px_14px_rgba(0,76,94,0.07)] transition hover:-translate-y-0.5 hover:bg-white lg:h-11 lg:w-11" aria-label="Instagram" title="Instagram">
              <Icon name="instagram" className="h-[1.05rem] w-[1.05rem]" />
            </a>
          ) : null}
          <Link href="/iletisim" className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/60 text-brand-dark shadow-[0_5px_14px_rgba(0,76,94,0.07)] transition hover:-translate-y-0.5 hover:bg-white lg:h-11 lg:w-11" aria-label="İletişim sayfası" title="İletişim">
            <Icon name="phone" className="h-[1.05rem] w-[1.05rem]" />
          </Link>
        </div>

        <button ref={menuButtonRef} type="button" className="focus-ring inline-flex h-11 w-11 items-center justify-center justify-self-end rounded-full border border-white/80 bg-white/55 text-brand-dark shadow-[0_5px_14px_rgba(0,76,94,0.07)] md:hidden" onClick={toggleMenu} aria-expanded={isOpen} aria-controls="mobile-menu" aria-label={isOpen ? "Menüyü kapat" : "Menüyü aç"}>
          <Icon name={isOpen ? "close" : "menu"} className="h-5 w-5" />
        </button>
      </div>

      {isOpen ? (
        <div id="mobile-menu" className="navigation-surface relative mx-auto mt-2 w-full max-w-[86rem] p-3 md:hidden">
          <nav className="grid gap-1" aria-label="Mobil menü">
            {navigation.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link data-mobile-menu-link key={item.href} href={item.href} onClick={closeMenu} className={`focus-ring rounded-full px-4 py-3 text-base font-bold transition-colors ${isActive ? "bg-white text-brand-dark shadow-[0_2px_10px_rgba(0,76,94,0.1)]" : "text-ink hover:bg-white/60 hover:text-brand-dark"}`}>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
      </div>
    </header>
  );
}
