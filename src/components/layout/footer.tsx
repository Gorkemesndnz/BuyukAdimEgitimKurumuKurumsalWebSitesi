import Link from "next/link";
import { CookiePreferencesButton } from "@/components/privacy/cookie-preferences-button";
import { navigation, siteConfig } from "@/data/site";
import { BrandMark } from "@/components/ui/brand-mark";
import { Icon } from "@/components/ui/icon";
import { FooterBackToTop } from "./footer-back-to-top";

export function Footer() {
  return (
    <footer className="bg-ink pb-24 pt-14 text-white sm:pb-14">
      <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_.8fr_1fr] lg:gap-14">
        <div>
          <BrandMark inverted />
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/70">
            Her bireyin gelişim yolculuğunda ailelerle birlikte; sevgi, sabır ve uzmanlıkla ilerliyoruz.
          </p>
          <div className="mt-6 flex items-center gap-2">
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition hover:-translate-y-0.5 hover:bg-white/20"
              aria-label="WhatsApp üzerinden iletişim"
              title="WhatsApp"
            >
              <Icon name="whatsapp" className="h-4 w-4" />
            </a>
            {siteConfig.instagram ? (
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition hover:-translate-y-0.5 hover:bg-white/20"
                aria-label="Instagram"
                title="Instagram"
              >
                <Icon name="instagram" className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-extrabold uppercase tracking-[0.12em] text-aqua">Hızlı erişim</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="focus-ring text-sm font-semibold text-white/72 transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-extrabold uppercase tracking-[0.12em] text-aqua">İletişim</h2>
          <ul className="mt-5 grid gap-4 text-sm text-white/72">
            <li className="flex gap-3">
              <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-aqua" />
              <a className="focus-ring font-semibold transition hover:text-white" href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
            </li>
            <li className="flex gap-3">
              <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-aqua" />
              <a className="focus-ring break-all font-semibold transition hover:text-white" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li className="flex gap-3">
              <Icon name="map" className="mt-0.5 h-4 w-4 shrink-0 text-aqua" />
              <a className="focus-ring leading-6 transition hover:text-white" href={siteConfig.mapsHref} target="_blank" rel="noreferrer">{siteConfig.address}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-page relative mt-12 border-t border-white/15 py-7 sm:py-8">
        <div className="absolute left-0 top-1/2 hidden -translate-y-1/2 sm:block">
          <FooterBackToTop />
        </div>
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center text-xs text-white/60">
          <p>© {new Date().getFullYear()} {siteConfig.legalName}. Tüm hakları saklıdır.</p>
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 font-semibold" aria-label="Gizlilik bağlantıları">
            <Link href="/kvkk-aydinlatma-metni" className="focus-ring transition hover:text-white">KVKK Aydınlatma Metni</Link>
            <Link href="/cerez-politikasi" className="focus-ring transition hover:text-white">Çerez Politikası</Link>
            <CookiePreferencesButton />
          </nav>
          <p className="flex items-center gap-1.5 text-white/70">
            Büyük Adım için <Icon name="heart" className="h-3.5 w-3.5 text-aqua" /> özenle hazırlandı.
          </p>
          <div className="sm:hidden">
            <FooterBackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
