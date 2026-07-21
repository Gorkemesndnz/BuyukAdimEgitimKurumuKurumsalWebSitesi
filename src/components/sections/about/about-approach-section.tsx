import { SectionHeading } from "@/components/ui/section-heading";
import type { AboutPageContent } from "@/sanity/lib/marketing";
import { AboutVisualSurface } from "./about-visual-surface";

export function AboutApproachSection({approach}: {approach: AboutPageContent["approach"]}) {
  return (
    <section className="container-page section-space grid gap-10 lg:grid-cols-[1.02fr_.98fr] lg:items-center">
      <AboutVisualSurface
        visual={{ src: approach.image, alt: approach.imageAlt || "Büyük Adım yaklaşımını temsil eden görsel", label: approach.eyebrow }}
        className="min-h-80 rounded-[2rem] p-8 text-center text-white sm:p-10 lg:text-left"
        showLabel={false}
      >
        <p className="relative text-xs font-extrabold uppercase tracking-[0.13em] text-white/75">{approach.eyebrow}</p>
        <p className="heading-section relative mx-auto mt-8 max-w-md lg:mx-0">{approach.statement}</p>
      </AboutVisualSurface>
      <div>
        <SectionHeading eyebrow="Biz kimiz?" title={approach.title} description={approach.description} />
        <div className="mt-7 grid gap-3">
          {approach.points.map((point) => (
            <p key={point} className="rounded-2xl border border-line bg-white p-5 text-sm leading-6 text-ink-soft">
              {point}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
