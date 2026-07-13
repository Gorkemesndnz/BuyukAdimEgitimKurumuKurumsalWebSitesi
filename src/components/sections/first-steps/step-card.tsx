"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Footprints } from "lucide-react";
import { ShineBorder } from "@/components/ui/shine-border";
import { firstStepsVisualConfig } from "./config";
import type { Step } from "./types";
import { useStableIntersection } from "./use-stable-intersection";

interface StepCardProps {
  step: Step;
  reduceMotion: boolean;
}

export function StepCard({ step, reduceMotion }: StepCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const isVisible = useStableIntersection(cardRef, reduceMotion);
  const StepIcon = step.icon;
  const { cardMotion, shineColors } = firstStepsVisualConfig;

  return (
    <motion.article
      ref={cardRef}
      className="group relative overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-[0_16px_36px_rgba(0,93,115,0.07)]"
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion || isVisible ? "visible" : "hidden"}
      variants={{ hidden: cardMotion.hidden, visible: cardMotion.visible }}
      transition={reduceMotion ? { duration: 0 } : cardMotion.transition}
    >
      <ShineBorder
        shineColor={[...shineColors]}
        borderWidth={1.25}
        duration={9}
        className="opacity-0 transition-opacity duration-300 motion-safe:[animation-play-state:paused] group-hover:opacity-100 group-hover:motion-safe:[animation-play-state:running]"
      />

      <div className="relative flex items-center justify-between gap-4 rounded-b-[2rem] bg-ink px-5 py-3.5 sm:px-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-extrabold text-ink shadow-sm">
          <Footprints className="h-4 w-4 text-brand" aria-hidden="true" />
          Adım {step.stepNumber}
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-aqua">
          <StepIcon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>

      <div className="relative px-5 pb-6 pt-5 sm:px-6 sm:pb-7">
        <h3 className="text-xl font-bold tracking-[-0.035em] text-ink">{step.title}</h3>
        <p className="mt-3 text-[0.95rem] leading-7 text-ink-soft">{step.description}</p>
      </div>
    </motion.article>
  );
}
