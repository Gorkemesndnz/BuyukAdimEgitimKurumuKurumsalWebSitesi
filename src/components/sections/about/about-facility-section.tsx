import { SectionHeading } from "@/components/ui/section-heading";
import { aboutContent } from "@/data/about";
import { AboutVisualSurface } from "./about-visual-surface";

export function AboutFacilitySection() {
  const { facility } = aboutContent;

  return (
    <section className="container-page section-space">
      <SectionHeading eyebrow={facility.eyebrow} title={facility.title} description={facility.description} />
      <div className="mt-8 grid gap-4 md:grid-cols-[1.35fr_.9fr]">
        {facility.visuals.map((visual, index) => (
          <AboutVisualSurface
            key={visual.label}
            visual={visual}
            className={`min-h-48 rounded-[1.75rem] ${index === 0 ? "md:row-span-2 md:min-h-[30rem]" : ""}`}
          />
        ))}
      </div>
    </section>
  );
}
