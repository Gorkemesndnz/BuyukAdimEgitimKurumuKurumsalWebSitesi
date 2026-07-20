import { useId } from "react";
import { MobileFirstStepsStory } from "./mobile-first-steps-story";
import { StepCard } from "./step-card";
import type { FirstStepsSectionProps } from "./types";

export function FirstStepsSection({
  eyebrow = "İlk adımda ne yapmalıyım",
  heading = "İlk görüşmeden destek planına, süreci birlikte netleştirelim",
  description,
  sectionId,
  steps,
}: FirstStepsSectionProps) {
  const headingId = useId();
  return (
    <section id={sectionId} className="container-page section-space scroll-mt-28" aria-labelledby={headingId}>
      <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-start lg:gap-16 xl:gap-24">
        <div className="lg:sticky lg:top-32">
          <p className="text-sm font-bold tracking-[0.12em] text-ink-soft">{eyebrow}</p>
          <h2 id={headingId} className="heading-section mt-4 max-w-[12ch] text-ink">
            {heading}
          </h2>
          {description ? <p className="body-text mt-6 max-w-md text-ink-soft">{description}</p> : null}
        </div>

        <div className="md:hidden">
          <MobileFirstStepsStory steps={steps.map(({ stepNumber, title, description }) => ({ stepNumber, title, description }))}>
            {steps.map((step) => <StepCard key={`${step.stepNumber}-${step.title}`} step={step} compact />)}
          </MobileFirstStepsStory>
        </div>

        <div data-testid="first-steps-desktop-list" className="relative hidden gap-8 md:grid lg:gap-[clamp(4.5rem,9vh,7rem)]">
          <div className="absolute -left-5 bottom-8 top-8 hidden border-l border-dashed border-line lg:block" aria-hidden="true" />
          {steps.map((step) => (
            <StepCard key={`${step.stepNumber}-${step.title}`} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
}
