import Link from "next/link";
import { CookiePreferencesButton } from "@/components/privacy/cookie-preferences-button";
import type { ResolvedSiteSettings } from "@/sanity/lib/settings";
import type { ResolvedFooterSettings, ResolvedNavigationSettings } from "@/sanity/lib/site-shell";
import { BrandMark } from "@/components/ui/brand-mark";
import { Icon } from "@/components/ui/icon";
import { FooterBackToTop } from "./footer-back-to-top";

export function Footer({settings, navigation, footer}: {settings: ResolvedSiteSettings; navigation: ResolvedNavigationSettings; footer: ResolvedFooterSettings}) {
  const instagram = settings.channels.find((channel) => channel.type === "instagram" && channel.isPrimary) || settings.channels.find((channel) => channel.type === "instagram");
  const iconNames = {phone: "phone", whatsapp: "whatsapp", email: "mail", instagram: "instagram", address: "map"} as const;
  return (
    <footer className="bg-ink pb-24 pt-14 text-white md:pb-14">
      <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_.8fr_1fr] lg:gap-14">
        <div>
          <BrandMark brand={settings.brand} name={settings.name} inverted />
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/70">
            {footer.description}
          </p>
          {instagram ? <div className="mt-8">
            <h2 className="text-xs font-extrabold uppercase tracking-[0.12em] text-theme-on-dark">{footer.socialHeading}</h2>
            <a
              href={instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring mt-4 inline-flex items-center gap-2.5 text-sm font-semibold text-white/72 transition hover:text-white"
              aria-label="Instagram hesabımızı aç"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white">
                <Icon name="instagram" className="h-4 w-4" />
              </span>
              <span>{instagram.label}</span>
            </a>
          </div> : null}
        </div>

        <div>
          <h2 className="text-xs font-extrabold uppercase tracking-[0.12em] text-theme-on-dark">{footer.quickLinksHeading}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1">
            {navigation.footerPrimaryItems.map((item) => (
              <li key={item.key}>
                {item.external ? <a href={item.href} target={item.openInNewTab ? "_blank" : undefined} rel={item.openInNewTab ? "noopener noreferrer" : undefined} className="focus-ring text-sm font-semibold text-white/72 transition hover:text-white">{item.label}</a> : <Link href={item.href} className="focus-ring text-sm font-semibold text-white/72 transition hover:text-white">{item.label}</Link>}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-extrabold uppercase tracking-[0.12em] text-theme-on-dark">{footer.contactHeading}</h2>
          <ul className="mt-5 grid gap-4 text-sm text-white/72">
            {footer.contactItems.map((item) => <li key={item.key} className="flex gap-3">
              <Icon name={iconNames[item.type]} className="mt-0.5 h-4 w-4 shrink-0 text-theme-on-dark" />
              <a className={`focus-ring transition hover:text-white ${item.type === "address" ? "leading-6" : "font-semibold"} ${item.type === "email" ? "break-all" : ""}`} href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noopener noreferrer" : undefined}>{item.displayText}</a>
            </li>)}
          </ul>
        </div>
      </div>

      <div className="container-page relative mt-12 border-t border-white/15 py-7 sm:py-8">
        <div className="absolute left-0 top-1/2 hidden -translate-y-1/2 sm:block">
          <FooterBackToTop label={footer.backToTopLabel} />
        </div>
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center text-xs text-white/60">
          <p>© {new Date().getFullYear()} {settings.legalName}. {footer.copyrightSuffix}</p>
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 font-semibold" aria-label="Gizlilik bağlantıları">
            {navigation.footerLegalItems.map((item) => item.external
              ? <a key={item.key} href={item.href} target={item.openInNewTab ? "_blank" : undefined} rel={item.openInNewTab ? "noopener noreferrer" : undefined} className="focus-ring transition hover:text-white">{item.label}</a>
              : <Link key={item.key} href={item.href} className="focus-ring transition hover:text-white">{item.label}</Link>)}
            <CookiePreferencesButton label={footer.cookiePreferencesLabel} />
          </nav>
          <div className="sm:hidden">
            <FooterBackToTop label={footer.backToTopLabel} />
          </div>
        </div>
      </div>
    </footer>
  );
}
