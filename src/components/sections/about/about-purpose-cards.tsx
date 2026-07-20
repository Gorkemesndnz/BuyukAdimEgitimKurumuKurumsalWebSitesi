import { aboutContent } from "@/data/about";

export function AboutPurposeCards() {
  return (
    <div data-testid="about-purpose-cards" className="grid gap-4 lg:justify-self-end lg:max-w-md">
      {aboutContent.purpose.map((purpose) => (
        <article key={purpose.title} className="rounded-[1.5rem] border border-line border-l-[3px] border-l-brand bg-white/85 p-6 shadow-[0_1.25rem_3.25rem_rgba(0,93,115,0.10)] backdrop-blur-sm">
          <h2 className="text-lg font-extrabold tracking-[-0.02em] text-ink">{purpose.title}</h2>
          <p className="body-text-small mt-3 text-ink-soft">{purpose.description}</p>
        </article>
      ))}
    </div>
  );
}
