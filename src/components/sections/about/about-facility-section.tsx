import { SectionHeading } from "@/components/ui/section-heading";
import type { AboutPageContent, SectionContent } from "@/sanity/lib/marketing";
import { AboutVisualSurface } from "./about-visual-surface";

export function AboutFacilitySection({copy, visuals, emptyMessage}: {copy: SectionContent; visuals: AboutPageContent["facilityVisuals"]; emptyMessage: string}) {
  return (
    <section className="container-page section-space">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
      <div className="mt-8 grid gap-4 md:grid-cols-[1.35fr_.9fr]">
        {visuals.map((visual, index) => (
          <AboutVisualSurface
            key={visual.label}
            visual={visual}
            className={`min-h-48 rounded-[1.75rem] ${index === 0 ? "md:row-span-2 md:min-h-[30rem]" : ""}`}
          />
        ))}
        {!visuals.length ? <AboutVisualSurface visual={{alt: emptyMessage, label: emptyMessage}} className="min-h-64 rounded-[1.75rem] md:col-span-2" /> : null}
      </div>
    </section>
  );
}
