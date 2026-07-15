"use client";

import { useId } from "react";
import { useReducedMotion } from "motion/react";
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
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section id={sectionId} className="container-page section-space scroll-mt-28" aria-labelledby={headingId}>
      <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-start lg:gap-16 xl:gap-24">
        <div className="lg:sticky lg:top-32">
          <p className="text-sm font-bold tracking-[0.12em] text-ink-soft">{eyebrow}</p>
          <h2 id={headingId} className="mt-4 max-w-[12ch] font-serif text-4xl font-bold leading-[1.08] tracking-[-0.045em] text-ink sm:text-5xl lg:text-[3.5rem]">
            {heading}
          </h2>
          {description ? <p className="mt-6 max-w-md text-base leading-7 text-ink-soft">{description}</p> : null}
        </div>

        <div className="relative grid gap-8 lg:gap-[clamp(4.5rem,9vh,7rem)]">
          <div className="absolute -left-5 bottom-8 top-8 hidden border-l border-dashed border-line lg:block" aria-hidden="true" />
          {steps.map((step) => (
            <StepCard
              key={`${step.stepNumber}-${step.title}`}
              step={step}
              reduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
