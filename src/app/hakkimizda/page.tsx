import type { Metadata } from "next";
import { ContactCta } from "@/components/blocks/contact-cta";
import { PageIntro } from "@/components/blocks/page-intro";
import { AboutApproachSection } from "@/components/sections/about/about-approach-section";
import { AboutFacilitySection } from "@/components/sections/about/about-facility-section";
import { AboutFounderSection } from "@/components/sections/about/about-founder-section";
import { AboutPurposeCards } from "@/components/sections/about/about-purpose-cards";
import { AboutValuesSection } from "@/components/sections/about/about-values-section";
import { createPageMetadata } from "@/lib/metadata";
import { getSiteSettings } from "@/sanity/lib/settings";
import { getAboutPageContent } from "@/sanity/lib/marketing";

export async function generateMetadata(): Promise<Metadata> {
  const [page, site] = await Promise.all([getAboutPageContent(), getSiteSettings()]);
  return createPageMetadata({title: page.seo?.title || "Hakkımızda", description: page.seo?.description || page.introDescription, image: page.seo?.imageUrl, path: "/hakkimizda", site});
}

export default async function AboutPage() {
  const [settings, page] = await Promise.all([getSiteSettings(), getAboutPageContent()]);
  return (
    <>
      <PageIntro eyebrow={page.introEyebrow} title={page.introTitle} description={page.introDescription} aside={<AboutPurposeCards purposes={page.purposes} />} />
      <AboutApproachSection approach={page.approach} />
      <AboutFounderSection settings={settings} eyebrow={page.founderEyebrow} description={page.founderDescription} imageLabel={page.founderImageLabel} />
      <AboutValuesSection copy={page.valuesSection} values={page.values} />
      <AboutFacilitySection copy={page.facilitySection} visuals={page.facilityVisuals} emptyMessage={page.emptyVisualsMessage} />
      <ContactCta />
    </>
  );
}
