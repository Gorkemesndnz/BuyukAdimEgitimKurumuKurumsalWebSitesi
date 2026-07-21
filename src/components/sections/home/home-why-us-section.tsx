import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { ShineBorder } from "@/components/ui/shine-border";
import type { ResolvedSiteSettings } from "@/sanity/lib/settings";
import type { FeatureContent, SectionContent } from "@/sanity/lib/marketing";

const shineColors = ["var(--color-brand-dark)", "var(--theme-accent-soft)", "var(--color-theme-on-dark)", "var(--color-brand)"];

export function HomeWhyUsSection({settings, copy, founderEyebrow, reasons}: {settings: ResolvedSiteSettings; copy: SectionContent; founderEyebrow: string; reasons: FeatureContent[]}) {
  return (
    <section className="container-page section-space">
      <div className="grid gap-10 lg:grid-cols-[1fr_.95fr] lg:items-start">
        <aside className="relative flex min-h-80 flex-col overflow-hidden rounded-[2rem] bg-[var(--theme-brand-gradient)] p-8 text-center text-white sm:p-10 lg:sticky lg:top-28 lg:self-start">
          <div className="dot-grid absolute bottom-0 left-0 h-36 w-36 opacity-30" />
          <span className="relative self-center text-xs font-extrabold uppercase tracking-[0.13em] text-white/80">
            {founderEyebrow}
          </span>
          <blockquote className="heading-section relative mt-7 w-full max-w-none text-balance text-center">
            “{settings.founderQuote}”
          </blockquote>
          <footer className="relative mt-auto flex items-center justify-center gap-3 border-t border-white/20 pt-5 text-left">
            <div
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-xs font-extrabold tracking-wide text-white"
            >
              SE
            </div>
            <div className="text-sm leading-5">
              <cite className="block not-italic font-bold text-white">{settings.founder}</cite>
              <span className="text-white/75">{settings.founderTitle}</span>
            </div>
          </footer>
        </aside>

        <div>
          <SectionHeading
            eyebrow={copy.eyebrow}
            title={copy.title}
            description={copy.description}
          />
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <article
                key={reason.key}
                className={`group relative overflow-hidden rounded-2xl bg-white p-5 shadow-[0_12px_28px_rgba(0,93,115,0.06)] ${index % 2 === 1 ? "lg:translate-y-6" : ""}`}
              >
                <ShineBorder
                  shineColor={shineColors}
                  borderWidth={1.25}
                  duration={9}
                  className="opacity-0 transition-opacity duration-300 motion-safe:[animation-play-state:paused] group-hover:opacity-100 group-hover:motion-safe:[animation-play-state:running]"
                />
                <div className="relative flex items-center gap-3">
                  <Icon name={reason.icon} className="h-6 w-6 shrink-0 text-brand" />
                  <h3 className="heading-card text-ink">{reason.title}</h3>
                </div>
                <p className="body-text-small relative mt-3 text-ink-soft">{reason.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
