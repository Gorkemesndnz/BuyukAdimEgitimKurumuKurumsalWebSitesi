import { aboutContent } from "@/data/about";
import { AboutVisualSurface } from "./about-visual-surface";

export function AboutFounderSection() {
  const { founder } = aboutContent;

  return (
    <section className="bg-sky">
      <div className="container-page section-space grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
        <AboutVisualSurface visual={founder.visual} monogram="SE" className="aspect-[4/3] rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/5]" />
        <div className="max-w-2xl lg:py-8">
          <p className="eyebrow">{founder.eyebrow}</p>
          <blockquote className="mt-5 text-3xl font-extrabold leading-tight tracking-[-0.05em] text-ink sm:text-4xl">
            “{founder.quote}”
          </blockquote>
          <p className="mt-5 text-base leading-7 text-ink-soft">{founder.description}</p>
          <footer className="mt-7 border-t border-line pt-5">
            <cite className="block not-italic font-extrabold text-ink">{founder.name}</cite>
            <span className="mt-1 block text-sm text-ink-soft">{founder.title}</span>
          </footer>
        </div>
      </div>
    </section>
  );
}
