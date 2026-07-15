"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navigation, siteConfig } from "@/data/site";
import { BrandMark } from "@/components/ui/brand-mark";
import { Icon } from "@/components/ui/icon";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto grid min-h-[4.65rem] w-full max-w-[86rem] grid-cols-[1fr_auto] items-center gap-3 rounded-[1.45rem] border border-white/60 bg-white/42 px-3 shadow-[0_12px_35px_rgba(0,76,94,0.12)] backdrop-blur-xl sm:px-5 md:grid-cols-[minmax(10rem,1fr)_auto_minmax(5rem,1fr)]">
        <div className="justify-self-start"><BrandMark responsive /></div>

        <nav className="hidden justify-self-center whitespace-nowrap rounded-full border border-white/65 bg-white/46 p-1 shadow-[0_5px_16px_rgba(0,76,94,0.05)] md:flex" aria-label="Ana menü">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link key={item.href} href={item.href} className={`focus-ring rounded-full px-2 py-2 text-[0.78rem] font-bold transition-colors lg:px-3.5 lg:text-sm ${isActive ? "bg-white text-brand-dark shadow-[0_2px_10px_rgba(0,76,94,0.1)]" : "text-ink-soft hover:bg-white/80 hover:text-brand-dark"}`}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center justify-self-end gap-2 md:flex">
          <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer" className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_18px_rgba(37,211,102,0.28)] transition hover:-translate-y-0.5 hover:bg-[#1ebe5d] lg:h-11 lg:w-11" aria-label="WhatsApp üzerinden iletişim" title="WhatsApp">
            <Icon name="whatsapp" className="h-[1.1rem] w-[1.1rem]" />
          </a>
          {siteConfig.instagram ? (
            <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/60 text-[#b73580] shadow-[0_5px_14px_rgba(0,76,94,0.07)] transition hover:-translate-y-0.5 hover:bg-white lg:h-11 lg:w-11" aria-label="Instagram" title="Instagram">
              <Icon name="instagram" className="h-[1.05rem] w-[1.05rem]" />
            </a>
          ) : null}
          <Link href="/iletisim" className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/60 text-brand-dark shadow-[0_5px_14px_rgba(0,76,94,0.07)] transition hover:-translate-y-0.5 hover:bg-white lg:h-11 lg:w-11" aria-label="İletişim sayfası" title="İletişim">
            <Icon name="phone" className="h-[1.05rem] w-[1.05rem]" />
          </Link>
        </div>

        <button type="button" className="focus-ring inline-flex h-11 w-11 items-center justify-center justify-self-end rounded-full border border-white/80 bg-white/55 text-brand-dark shadow-[0_5px_14px_rgba(0,76,94,0.07)] md:hidden" onClick={() => setIsOpen((value) => !value)} aria-expanded={isOpen} aria-controls="mobile-menu" aria-label={isOpen ? "Menüyü kapat" : "Menüyü aç"}>
          <Icon name={isOpen ? "close" : "menu"} className="h-5 w-5" />
        </button>
      </div>

      {isOpen ? (
        <div id="mobile-menu" className="mx-auto mt-2 w-full max-w-[86rem] rounded-[1.45rem] border border-white/80 bg-white/85 px-4 pb-5 pt-3 shadow-[0_12px_35px_rgba(0,76,94,0.12)] backdrop-blur-xl md:hidden">
          <nav className="grid gap-1" aria-label="Mobil menü">
            {navigation.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link key={item.href} href={item.href} onClick={closeMenu} className={`focus-ring rounded-xl px-4 py-3 text-base font-bold ${isActive ? "bg-sky text-brand-dark" : "text-ink"}`}>
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-4">
              <a href={siteConfig.phoneHref} className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line font-bold text-brand-dark">
                <Icon name="phone" className="h-4 w-4" /> Ara
              </a>
              <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer" className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand font-bold text-white">
                <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
