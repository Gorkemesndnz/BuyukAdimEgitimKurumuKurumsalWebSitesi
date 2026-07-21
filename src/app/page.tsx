import { ContactCta } from "@/components/blocks/contact-cta";
import { HeroCarousel } from "@/components/blocks/hero-carousel";
import { HomeBlogPreviewSection } from "@/components/sections/home/home-blog-preview-section";
import { HomeFaqSection } from "@/components/sections/home/home-faq-section";
import { HomeFirstStepsSection } from "@/components/sections/home/home-first-steps-section";
import { HomeGalleryPreviewSection } from "@/components/sections/home/home-gallery-preview-section";
import { HomeHighlightsSection } from "@/components/sections/home/home-highlights-section";
import { HomeServicesSection } from "@/components/sections/home/home-services-section";
import { HomeSupportSignalsSection } from "@/components/sections/home/home-support-signals-section";
import { HomeTeamPreviewSection } from "@/components/sections/home/home-team-preview-section";
import { HomeWhyUsSection } from "@/components/sections/home/home-why-us-section";
import { getAllArticleMeta } from "@/sanity/lib/posts";
import { getGalleryContent } from "@/sanity/lib/gallery";
import { getSiteSettings } from "@/sanity/lib/settings";
import { getHomePageContent } from "@/sanity/lib/marketing";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const [home, site] = await Promise.all([getHomePageContent(), getSiteSettings()]);
  return createPageMetadata({title: home.seo?.title || site.name, description: home.seo?.description || site.description, image: home.seo?.imageUrl, path: "/", site});
}

export default async function HomePage() {
  const [articles, gallery, site, home] = await Promise.all([getAllArticleMeta(), getGalleryContent(), getSiteSettings(), getHomePageContent()]);
  return (
    <>
      <HeroCarousel slides={home.heroSlides} phoneHref={site.phoneHref} phoneDisplay={site.phoneDisplay} whatsappHref={site.whatsappHref} phoneLabel={home.heroPhoneLabel} whatsappLabel={home.heroWhatsappLabel} />
      <HomeHighlightsSection items={home.highlights} />
      <HomeSupportSignalsSection copy={home.supportSection} primaryAction={home.supportPrimaryAction} secondaryAction={home.supportSecondaryAction} items={home.supportSignals} />
      <HomeServicesSection copy={home.servicesSection} buttonLabel={home.servicesButtonLabel} services={home.services} />
      <HomeFirstStepsSection copy={home.firstStepsSection} steps={home.firstSteps} />
      <HomeWhyUsSection settings={site} copy={home.whyUsSection} founderEyebrow={home.founderEyebrow} reasons={home.reasons} />
      <HomeTeamPreviewSection copy={home.teamSection} buttonLabel={home.teamButtonLabel} members={home.team} />
      <HomeGalleryPreviewSection albums={gallery.albums} items={gallery.items} copy={home.gallerySection} buttonLabel={home.galleryButtonLabel} />
      <HomeBlogPreviewSection articles={articles} copy={home.blogSection} buttonLabel={home.blogButtonLabel} />
      <HomeFaqSection copy={home.faqSection} items={home.faqs} />
      <ContactCta />
    </>
  );
}
import type { Metadata } from "next";
