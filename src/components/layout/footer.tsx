import Link from "next/link";
import { navigation, siteConfig } from "@/data/site";
import { BrandMark } from "@/components/ui/brand-mark";
import { Icon } from "@/components/ui/icon";

export function Footer() {
  return (
    <footer className="bg-ink pb-24 pt-14 text-white sm:pb-14">
      <div className="container-page grid gap-10 lg:grid-cols-[1.3fr_.8fr_1fr]">
        <div>
          <BrandMark inverted />
          <p className="mt-5 max-w-md text-sm leading-6 text-white/72">Her bireyin gelişim yolculuğunda ailelerle birlikte; sevgi, sabır ve uzmanlıkla ilerliyoruz.</p>
          <div className="mt-6 flex gap-2">
            <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer" className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="WhatsApp üzerinden iletişim">
              <Icon name="message" className="h-4 w-4" />
            </a>
            <a href={siteConfig.instagram} className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Instagram">
              <Icon name="instagram" className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.12em] text-aqua">Hızlı erişim</h2>
          <ul className="mt-4 grid gap-3">
            {navigation.map((item) => (
              <li key={item.href}><Link href={item.href} className="focus-ring text-sm font-semibold text-white/75 hover:text-white">{item.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.12em] text-aqua">İletişim</h2>
          <ul className="mt-4 grid gap-4 text-sm text-white/75">
            <li className="flex gap-3"><Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-aqua" /><a className="focus-ring hover:text-white" href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a></li>
            <li className="flex gap-3"><Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-aqua" /><a className="focus-ring break-all hover:text-white" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
            <li className="flex gap-3"><Icon name="map" className="mt-0.5 h-4 w-4 shrink-0 text-aqua" /><a className="focus-ring hover:text-white" href={siteConfig.mapsHref} target="_blank" rel="noreferrer">{siteConfig.address}</a></li>
          </ul>
        </div>
      </div>
      <div className="container-page mt-12 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 text-xs text-white/55 sm:flex-row">
        <span>© {new Date().getFullYear()} {siteConfig.legalName}. Tüm hakları saklıdır.</span>
        <span>KVKK ve yasal metinler yayından önce kurum onayıyla eklenecektir.</span>
      </div>
    </footer>
  );
}
