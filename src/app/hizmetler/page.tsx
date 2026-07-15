import type { Metadata } from "next";
import { ContactCta } from "@/components/blocks/contact-cta";
import { PageIntro } from "@/components/blocks/page-intro";
import { ServiceCard } from "@/components/blocks/service-card";
import { services } from "@/data/services";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({ title: "Hizmetler", description: "Özel Büyük Adım'ın özel eğitim, otizm desteği, fizyoterapi ve rehabilitasyon hizmet alanları.", path: "/hizmetler" });

export default function ServicesPage() {
  return <><PageIntro eyebrow="Hizmet alanlarımız" title="İhtiyaca göre şekillenen destek alanları." description="Kurumda sunulan hizmetlerin kapsamını inceleyebilir, size uygun seçenekler için bizimle iletişime geçebilirsiniz." /><section className="container-page section-space"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{services.map((service) => <ServiceCard key={service.slug} service={service} />)}</div></section><ContactCta /></>;
}
