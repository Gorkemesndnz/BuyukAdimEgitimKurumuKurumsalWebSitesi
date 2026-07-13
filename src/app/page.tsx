import { ContactCta } from "@/components/blocks/contact-cta";
import { HeroCarousel } from "@/components/blocks/hero-carousel";
import { ServicesPreviewSection } from "@/components/blocks/services-preview-section";
import { HomeBlogPreviewSection } from "@/components/sections/home/home-blog-preview-section";
import { HomeFaqSection } from "@/components/sections/home/home-faq-section";
import { HomeFirstStepsSection } from "@/components/sections/home/home-first-steps-section";
import { HomeGalleryPreviewSection } from "@/components/sections/home/home-gallery-preview-section";
import { HomeHighlightsSection } from "@/components/sections/home/home-highlights-section";
import { HomeTeamPreviewSection } from "@/components/sections/home/home-team-preview-section";
import { HomeWhyUsSection } from "@/components/sections/home/home-why-us-section";

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <HomeHighlightsSection />
      <ServicesPreviewSection />
      <HomeFirstStepsSection />
      <HomeWhyUsSection />
      <HomeTeamPreviewSection />
      <HomeGalleryPreviewSection />
      <HomeBlogPreviewSection />
      <HomeFaqSection />
      <ContactCta />
    </>
  );
}
