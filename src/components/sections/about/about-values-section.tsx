import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutContent } from "@/data/about";

export function AboutValuesSection() {
  return (
    <section className="bg-sky">
      <div className="container-page section-space">
        <SectionHeading
          eyebrow="Değerlerimiz"
          title="Yolumuzu belirleyen ilkeler."
          description="Tüm kurum iletişiminde ve ailelerle olan ilişkimizde bu ilkeleri merkeze alırız."
          align="center"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aboutContent.values.map((value) => (
            <article key={value.title} className="rounded-[1.5rem] bg-white p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
                <Icon name={value.icon} className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-xl font-extrabold tracking-[-0.04em] text-ink">{value.title}</h2>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{value.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
