import type { Metadata } from "next";
import { ContactCta } from "@/components/blocks/contact-cta";
import { PageIntro } from "@/components/blocks/page-intro";
import { AboutApproachSection } from "@/components/sections/about/about-approach-section";
import { AboutFacilitySection } from "@/components/sections/about/about-facility-section";
import { AboutFounderSection } from "@/components/sections/about/about-founder-section";
import { AboutPurposeCards } from "@/components/sections/about/about-purpose-cards";
import { AboutValuesSection } from "@/components/sections/about/about-values-section";
import { aboutContent } from "@/data/about";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Hakkımızda",
  description: "Özel Büyük Adım Eğitim ve Rehabilitasyon Merkezi'nin yaklaşımı, değerleri ve aile odaklı çalışma anlayışı.",
  path: "/hakkimizda",
});

export default function AboutPage() {
  return (
    <>
      <PageIntro {...aboutContent.intro} aside={<AboutPurposeCards />} />
      <AboutApproachSection />
      <AboutFounderSection />
      <AboutValuesSection />
      <AboutFacilitySection />
      <ContactCta />
    </>
  );
}
