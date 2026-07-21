import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/blocks/contact-cta";
import { PageIntro } from "@/components/blocks/page-intro";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";
import { createPageMetadata } from "@/lib/metadata";
import { SmartBackLink } from "@/components/navigation/smart-back-link";
import { getSiteSettings } from "@/sanity/lib/settings";
import { getServiceBySlug, getServices } from "@/sanity/lib/marketing";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [service, site] = await Promise.all([getServiceBySlug(slug), getSiteSettings()]);
  return service
    ? createPageMetadata({ title: service.seo?.title || service.title, description: service.seo?.description || service.summary, image: service.seo?.imageUrl || service.image, path: `/hizmetler/${service.slug}`, site })
    : {};
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();
  const site = await getSiteSettings();

  const serviceUrl = `${site.siteUrl}/hizmetler/${service.slug}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.summary,
        url: serviceUrl,
        provider: { "@type": "EducationalOrganization", name: site.legalName, url: site.siteUrl },
        areaServed: "Amasya",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: site.siteUrl },
          { "@type": "ListItem", position: 2, name: "Hizmetler", item: `${site.siteUrl}/hizmetler` },
          { "@type": "ListItem", position: 3, name: service.title, item: serviceUrl },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <PageIntro title={service.title} description={service.summary} titleClassName="service-detail-title">
        <SmartBackLink fallbackHref="/hizmetler" fallbackLabel="tüm hizmetlere dön" label="Tüm hizmetlere dön" />
      </PageIntro>
      <section data-testid="service-detail-content" className="container-page section-space grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div className="relative flex min-h-56 items-center justify-center overflow-hidden rounded-[2rem] bg-brand text-white sm:min-h-72">
          {service.image ? <Image src={service.image} alt={service.imageAlt || service.title} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" /> : <><div className="dot-grid absolute inset-0 opacity-25" /><span className="flex h-28 w-28 items-center justify-center rounded-[2rem] border border-white/25 bg-white/10"><Icon name={service.icon} className="h-14 w-14" /></span></>}
        </div>
        <div>
          <div className="grid gap-4">
            <p className="body-lead text-ink-soft">{service.description}</p>
            {service.details.map((detail) => <p key={detail} className="body-text text-ink-soft">{detail}</p>)}
          </div>
          <h2 className="heading-subsection mt-8 text-ink">{service.focusAreasTitle}</h2>
          <ul className="mt-5 grid gap-3">
            {service.focusAreas.map((area) => (
              <li key={area} className="flex items-center gap-3 rounded-xl border border-line bg-white p-4 font-bold text-ink">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky text-brand"><Icon name="heart" className="h-3.5 w-3.5" /></span>
                {area}
              </li>
            ))}
          </ul>
          <div className="mt-8"><ButtonLink href="/iletisim" icon>{service.contactButtonLabel}</ButtonLink></div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
