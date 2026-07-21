import type { Metadata } from "next";
import { ContactCta } from "@/components/blocks/contact-cta";
import { PageIntro } from "@/components/blocks/page-intro";
import { ServiceCard } from "@/components/blocks/service-card";
import { createPageMetadata } from "@/lib/metadata";
import { getServices, getServicesPageContent } from "@/sanity/lib/marketing";
import { getSiteSettings } from "@/sanity/lib/settings";

export async function generateMetadata(): Promise<Metadata> {
  const [page, site] = await Promise.all([getServicesPageContent(), getSiteSettings()]);
  return createPageMetadata({title: page.seo?.title || "Hizmetler", description: page.seo?.description || page.introDescription, image: page.seo?.imageUrl, path: "/hizmetler", site});
}

export default async function ServicesPage() {
  const [services, page] = await Promise.all([getServices(), getServicesPageContent()]);
  return <><PageIntro eyebrow={page.introEyebrow} title={page.introTitle} description={page.introDescription} /><section className="container-page section-space"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{services.map((service) => <ServiceCard key={service.id} service={service} />)}</div>{!services.length ? <p className="rounded-2xl border border-line bg-white p-8 text-center font-bold text-ink-soft">{page.emptyMessage}</p> : null}</section><ContactCta /></>;
}
