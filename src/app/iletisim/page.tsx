import type { Metadata } from "next";
import { PageIntro } from "@/components/blocks/page-intro";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = { title: "İletişim", description: "Özel Büyük Adım iletişim bilgileri, WhatsApp, telefon ve Amasya konum bilgisi." };

const contactItems = [
  { icon: "phone" as const, title: "Telefon", text: siteConfig.phoneDisplay, href: siteConfig.phoneHref },
  { icon: "message" as const, title: "WhatsApp", text: siteConfig.whatsappDisplay, href: siteConfig.whatsappHref },
  { icon: "mail" as const, title: "E-posta", text: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: "map" as const, title: "Adres", text: siteConfig.address, href: siteConfig.mapsHref },
];

export default function ContactPage() {
  return <><PageIntro eyebrow="İletişim" title="Bize dilediğiniz kanaldan ulaşın." description="Sorularınız için telefonla arayabilir, WhatsApp üzerinden yazabilir veya Google Maps ile yol tarifi alabilirsiniz." /><section className="container-page section-space grid gap-6 lg:grid-cols-[.86fr_1.14fr]"><div className="grid gap-3">{contactItems.map((item) => <a key={item.title} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined} className="focus-ring flex gap-4 rounded-2xl border border-line bg-white p-5 transition hover:border-brand/30"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky text-brand"><Icon name={item.icon} className="h-5 w-5" /></span><span><span className="block text-xs font-extrabold uppercase tracking-[.11em] text-brand">{item.title}</span><span className="mt-1 block text-sm font-bold text-ink">{item.text}</span></span></a>)}<div className="mt-3 rounded-2xl bg-brand p-6 text-white"><p className="text-sm font-bold text-white/70">Geri dönüş talebi</p><h2 className="mt-2 text-xl font-extrabold tracking-[-.04em]">Uygun olduğunuzda sizi arayalım.</h2><a href={siteConfig.callbackWhatsappHref} target="_blank" rel="noreferrer" className="focus-ring mt-5 inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-extrabold text-brand-dark">WhatsApp&apos;tan talep oluşturun</a></div></div><div className="overflow-hidden rounded-[2rem] border border-line bg-white p-2"><iframe title="Özel Büyük Adım konumu" src={siteConfig.mapsEmbedHref} className="h-[34rem] w-full rounded-[1.55rem] border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><div className="flex flex-wrap items-center justify-between gap-3 p-5"><div><p className="font-extrabold text-ink">Özel Büyük Adım</p><p className="mt-1 text-sm text-ink-soft">{siteConfig.address}</p></div><ButtonLink href={siteConfig.mapsHref} target="_blank" variant="secondary" icon>Yol tarifi al</ButtonLink></div></div></section></>;
}
