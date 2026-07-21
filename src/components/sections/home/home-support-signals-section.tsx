import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";
import { ShineBorder } from "@/components/ui/shine-border";
import type { ActionContent, FeatureContent, SectionContent } from "@/sanity/lib/marketing";

const shineColors = ["var(--color-brand-dark)", "var(--theme-accent-soft)", "var(--color-theme-on-dark)", "var(--color-brand)"];

export function HomeSupportSignalsSection({copy, primaryAction, secondaryAction, items}: {copy: SectionContent; primaryAction: ActionContent; secondaryAction: ActionContent; items: FeatureContent[]}) {
  return (
    <section className="bg-sky/70" aria-labelledby="support-signals-heading">
      <div className="container-page section-space">
        <div
          className="grid gap-5 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch"
        >
          <div
            className="relative overflow-hidden rounded-[2rem] bg-[var(--theme-brand-gradient)] p-7 text-white sm:p-9"
          >
            <div className="dot-grid absolute -bottom-5 -right-5 h-40 w-40 opacity-25" aria-hidden="true" />
            <span className="relative text-xs font-extrabold uppercase tracking-[0.13em] text-white/75">
              {copy.eyebrow}
            </span>
            <h2
              id="support-signals-heading"
              className="relative mt-5 max-w-[14ch] text-3xl font-extrabold leading-[1.08] tracking-[-0.05em] sm:text-4xl"
            >
              {copy.title}
            </h2>
            <p className="relative mt-5 max-w-xl text-[0.98rem] leading-7 text-white/82">
              {copy.description}
            </p>
            <div className="relative mt-7 flex flex-wrap gap-3">
              <ButtonLink href={primaryAction.href} variant="light" icon>
                {primaryAction.label}
              </ButtonLink>
              <Link
                href={secondaryAction.href}
                className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 px-5 text-sm font-extrabold text-white transition-colors hover:border-white/65 hover:bg-white/10"
              >
                {secondaryAction.label}
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((signal) => (
              <article
                key={signal.key}
                className="group relative overflow-hidden rounded-[1.75rem] border border-line bg-white p-6"
              >
                <ShineBorder
                  shineColor={shineColors}
                  borderWidth={1.1}
                  duration={9}
                  className="opacity-0 transition-opacity duration-300 motion-safe:[animation-play-state:paused] group-hover:opacity-100 group-hover:motion-safe:[animation-play-state:running]"
                />
                <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-sky text-brand">
                  <Icon name={signal.icon} className="h-5 w-5" />
                </span>
                <h3 className="heading-card relative mt-5 text-ink">
                  {signal.title}
                </h3>
                <p className="body-text-small relative mt-3 text-ink-soft">{signal.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
