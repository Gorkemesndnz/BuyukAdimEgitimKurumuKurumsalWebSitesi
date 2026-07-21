import { Icon } from "@/components/ui/icon";
import type { FeatureContent } from "@/sanity/lib/marketing";

export function HomeHighlightsSection({items}: {items: FeatureContent[]}) {
  return (
    <section className="container-page relative z-10 -mt-6 grid gap-3 sm:grid-cols-3" aria-label="Büyük Adım yaklaşımının öne çıkanları">
      {items.map((highlight) => (
        <article
          key={highlight.key}
          className="flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-[0_12px_30px_rgba(0,93,115,0.08)]"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky text-brand">
            <Icon name={highlight.icon} className="h-5 w-5" />
          </span>
          <div>
            <h2 className="heading-card text-ink">{highlight.title}</h2>
            <p className="body-text-small mt-1 text-ink-soft">{highlight.description}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
