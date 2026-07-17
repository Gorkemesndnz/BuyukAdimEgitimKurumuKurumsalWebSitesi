import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/blocks/contact-cta";
import { PageIntro } from "@/components/blocks/page-intro";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";
import { SmartBackLink } from "@/components/navigation/smart-back-link";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service
    ? createPageMetadata({ title: service.title, description: service.summary, path: `/hizmetler/${service.slug}` })
    : {};
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const serviceUrl = `${siteConfig.siteUrl}/hizmetler/${service.slug}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.summary,
        url: serviceUrl,
        provider: { "@type": "EducationalOrganization", name: siteConfig.legalName, url: siteConfig.siteUrl },
        areaServed: "Amasya",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: siteConfig.siteUrl },
          { "@type": "ListItem", position: 2, name: "Hizmetler", item: `${siteConfig.siteUrl}/hizmetler` },
          { "@type": "ListItem", position: 3, name: service.title, item: serviceUrl },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <PageIntro eyebrow="Hizmet alanı" title={service.title} description={service.summary}>
        <SmartBackLink fallbackHref="/hizmetler" fallbackLabel="tüm hizmetlere dön" />
      </PageIntro>
      <section className="container-page section-space grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div className="relative flex min-h-72 items-center justify-center overflow-hidden rounded-[2rem] bg-brand text-white">
          <div className="dot-grid absolute inset-0 opacity-25" />
          <span className="flex h-28 w-28 items-center justify-center rounded-[2rem] border border-white/25 bg-white/10">
            <Icon name={service.icon} className="h-14 w-14" />
          </span>
        </div>
        <div>
          <p className="body-lead text-ink-soft">{service.description}</p>
          <h2 className="heading-subsection mt-8 text-ink">Desteklenen beceri alanları</h2>
          <ul className="mt-5 grid gap-3">
            {service.focusAreas.map((area) => (
              <li key={area} className="flex items-center gap-3 rounded-xl border border-line bg-white p-4 font-bold text-ink">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky text-brand"><Icon name="heart" className="h-3.5 w-3.5" /></span>
                {area}
              </li>
            ))}
          </ul>
          <div className="mt-8"><ButtonLink href="/iletisim" icon>Hizmet hakkında bilgi alın</ButtonLink></div>
        </div>
      </section>
      <section className="bg-sand"><div className="body-text-small container-page py-12 text-ink-soft">Bu sayfadaki bilgiler genel bilgilendirme amacı taşır. Hizmet kapsamı ve uygun yönlendirme, kurumla yapılacak görüşme sonrasında netleştirilir.</div></section>
      <ContactCta />
    </>
  );
}
