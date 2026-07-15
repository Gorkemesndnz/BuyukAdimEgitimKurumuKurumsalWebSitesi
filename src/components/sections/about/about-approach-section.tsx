import { SectionHeading } from "@/components/ui/section-heading";
import { aboutContent } from "@/data/about";
import { AboutVisualSurface } from "./about-visual-surface";

export function AboutApproachSection() {
  const { approach } = aboutContent;

  return (
    <section className="container-page section-space grid gap-10 lg:grid-cols-[1.02fr_.98fr] lg:items-center">
      <AboutVisualSurface
        visual={{ alt: "Büyük Adım yaklaşımını temsil eden dekoratif görsel", label: approach.eyebrow }}
        className="min-h-80 rounded-[2rem] p-8 text-white sm:p-10"
      >
        <p className="relative text-xs font-extrabold uppercase tracking-[0.13em] text-white/75">{approach.eyebrow}</p>
        <p className="relative mt-8 max-w-md text-3xl font-extrabold leading-tight tracking-[-0.05em]">{approach.statement}</p>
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
