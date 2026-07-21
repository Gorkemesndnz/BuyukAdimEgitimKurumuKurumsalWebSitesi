"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Children, useEffect, useRef, useState, type ReactNode } from "react";

type StoryStep = {
  stepNumber: number;
  title: string;
  description: string;
};

type MobileFirstStepsStoryProps = {
  steps: StoryStep[];
  children: ReactNode;
};

export function MobileFirstStepsStory({ steps, children }: MobileFirstStepsStoryProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cards = Children.toArray(children);
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [targetIndex, setTargetIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (reduceMotion || steps.length === 0) return;
    const nextIndex = Math.min(steps.length - 1, Math.floor(progress * steps.length));
    setTargetIndex((current) => current === nextIndex ? current : nextIndex);
  });

  useEffect(() => {
    if (reduceMotion || activeIndex === targetIndex) return;

    const nextIndex = activeIndex + Math.sign(targetIndex - activeIndex);
    const timer = window.setTimeout(() => {
      setActiveIndex(nextIndex);
    }, 400);

    return () => window.clearTimeout(timer);
  }, [activeIndex, reduceMotion, targetIndex]);

  if (reduceMotion) {
    return <div data-testid="mobile-first-steps-static" className="grid gap-6">{cards}</div>;
  }

  const activeStep = steps[activeIndex];

  return (
    <div ref={trackRef} data-testid="mobile-first-steps-story-track" className="relative h-[500svh]">
      <div className="sticky top-24 flex h-[calc(100svh-7rem)] items-center">
        <div data-testid="mobile-first-steps-story" data-active-step={activeStep?.stepNumber} className="w-full" aria-hidden="true">
          <div className="mb-4 flex items-center justify-between gap-4 px-1">
            <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-brand">Adım {activeStep?.stepNumber} / {steps.length}</span>
            <span className="text-xs font-bold text-ink-soft">Kaydırarak ilerleyin</span>
          </div>
          <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-line">
            <motion.div className="h-full rounded-full bg-brand" animate={{ width: `${((activeIndex + 1) / steps.length) * 100}%` }} transition={{ duration: 0.35, ease: "easeOut" }} />
          </div>
          <div className="relative min-h-[21rem] overflow-hidden rounded-[1.75rem]">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={activeStep?.stepNumber}
                data-testid="mobile-first-steps-story-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 bottom-2 top-0"
              >
                {cards[activeIndex]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <ol className="sr-only">
          {steps.map((step) => <li key={step.stepNumber}><h3>Adım {step.stepNumber}: {step.title}</h3><p>{step.description}</p></li>)}
        </ol>
      </div>
    </div>
  );
}
