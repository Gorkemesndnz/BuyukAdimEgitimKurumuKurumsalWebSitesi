import { Footprints } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { ShineBorder } from "@/components/ui/shine-border";
import { firstStepsVisualConfig } from "./config";
import type { Step } from "./types";

interface StepCardProps {
  step: Step;
  compact?: boolean;
}

export function StepCard({ step, compact = false }: StepCardProps) {
  const { shineColors } = firstStepsVisualConfig;

  return (
    <article
      className={`group relative h-full overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-[0_16px_36px_rgba(0,93,115,0.07)] ${compact ? "rounded-[1.5rem]" : ""}`}
    >
      <ShineBorder
        shineColor={[...shineColors]}
        borderWidth={1.25}
        duration={9}
        className="opacity-0 transition-opacity duration-300 motion-safe:[animation-play-state:paused] group-hover:opacity-100 group-hover:motion-safe:[animation-play-state:running]"
      />

      <div className={`relative flex items-center justify-between gap-4 rounded-b-[2rem] bg-ink ${compact ? "px-4 py-3" : "px-5 py-3.5 sm:px-6"}`}>
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-extrabold text-ink shadow-sm">
          <Footprints className="h-4 w-4 text-brand" aria-hidden="true" />
          Adım {step.stepNumber}
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-aqua">
          <Icon name={step.icon} className="h-5 w-5" />
        </span>
      </div>

      <div className={`relative ${compact ? "px-4 pb-5 pt-4" : "px-5 pb-6 pt-5 sm:px-6 sm:pb-7"}`}>
        <h3 className="heading-card text-ink">{step.title}</h3>
        <p className={`body-text text-ink-soft ${compact ? "mt-2 text-sm leading-6" : "mt-3"}`}>{step.description}</p>
      </div>
    </article>
  );
}
