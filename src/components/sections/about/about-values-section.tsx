import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import type { FeatureContent, SectionContent } from "@/sanity/lib/marketing";

export function AboutValuesSection({copy, values}: {copy: SectionContent; values: FeatureContent[]}) {
  return (
    <section className="bg-sky">
      <div className="container-page section-space">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
          align="center"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <article key={value.title} className="rounded-[1.5rem] bg-white p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
                <Icon name={value.icon} className="h-6 w-6" />
              </span>
              <h2 className="heading-card mt-5 text-ink">{value.title}</h2>
              <p className="body-text-small mt-3 text-ink-soft">{value.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
