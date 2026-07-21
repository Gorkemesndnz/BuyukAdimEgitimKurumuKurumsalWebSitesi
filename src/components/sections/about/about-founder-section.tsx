import { AboutVisualSurface } from "./about-visual-surface";
import type { ResolvedSiteSettings } from "@/sanity/lib/settings";

export function AboutFounderSection({settings, eyebrow, description, imageLabel}: {settings: ResolvedSiteSettings; eyebrow: string; description: string; imageLabel: string}) {
  return (
    <section className="bg-sky">
      <div className="container-page section-space grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
        <AboutVisualSurface visual={{src: settings.founderPhoto, alt: settings.founderPhotoAlt || `${settings.founder} profil fotoğrafı`, label: imageLabel}} monogram={settings.founderInitials} className="aspect-[4/3] rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/5]" />
        <div className="max-w-2xl lg:py-8">
          <p className="eyebrow">{eyebrow}</p>
          <blockquote className="heading-section mt-5 text-ink">
            “{settings.founderQuote}”
          </blockquote>
          <p className="body-text mt-5 text-ink-soft">{description}</p>
          <footer className="mt-7 border-t border-line pt-5">
            <cite className="block not-italic font-extrabold text-ink">{settings.founder}</cite>
            <span className="mt-1 block text-sm text-ink-soft">{settings.founderTitle}</span>
          </footer>
        </div>
      </div>
    </section>
  );
}
