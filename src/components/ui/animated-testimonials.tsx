"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Footprints } from "lucide-react";
import { cn } from "@/lib/utils";

export type AnimatedTestimonial = {
  id: string;
  quote: string;
  name: string;
  designation: string;
  initials: string;
  specialties: string[];
  src?: string;
  badge?: string;
};

type AnimatedTestimonialsProps = {
  testimonials: AnimatedTestimonial[];
  autoplay?: boolean;
  intervalMs?: number;
  className?: string;
};

const rotations = [-6, 4, -3, 6, -4, 3];

export function AnimatedTestimonials({
  testimonials,
  autoplay = false,
  intervalMs = 6500,
  className,
}: AnimatedTestimonialsProps) {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const itemCount = testimonials.length;

  useEffect(() => {
    if (!autoplay || isPaused || shouldReduceMotion || itemCount < 2) return;

    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % itemCount);
    }, intervalMs);

    return () => window.clearInterval(interval);
  }, [autoplay, intervalMs, isPaused, itemCount, shouldReduceMotion]);

  if (!itemCount) return null;

  const showNext = () => setActive((current) => (current + 1) % itemCount);
  const showPrevious = () => setActive((current) => (current - 1 + itemCount) % itemCount);
  const activeProfile = testimonials[active];

  return (
    <div
      className={cn("mt-10 grid gap-9 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-14", className)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="relative mx-auto h-[22rem] w-full max-w-xl sm:h-[26rem]" aria-hidden="true">
        {testimonials.map((testimonial, index) => {
          const isActive = index === active;
          const rotation = rotations[index % rotations.length];

          return (
            <motion.div
              key={testimonial.id}
              className="absolute inset-0 origin-bottom overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_24px_60px_rgba(0,93,115,0.14)]"
              initial={false}
              animate={
                shouldReduceMotion
                  ? { opacity: isActive ? 1 : 0, scale: 1, rotate: 0, x: 0 }
                  : {
                      opacity: isActive ? 1 : 0.34,
                      scale: isActive ? 1 : 0.93,
                      rotate: isActive ? 0 : rotation,
                      x: isActive ? 0 : index % 2 === 0 ? -12 : 12,
                    }
              }
              transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ zIndex: isActive ? 20 : itemCount - index }}
            >
              {testimonial.src ? (
                <Image
                  src={testimonial.src}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <div className="relative flex h-full items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#005e73_0%,#007a92_55%,#0db3c9_100%)] text-white">
                  <div className="dot-grid absolute inset-0 opacity-25" />
                  <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[2.5rem] border-white/10" />
                  <Footprints className="absolute bottom-8 right-8 h-24 w-24 text-white/12" />
                  <span className="relative flex h-36 w-36 items-center justify-center rounded-full border-[10px] border-white/15 bg-white text-5xl font-extrabold tracking-[-0.08em] text-brand shadow-xl sm:h-44 sm:w-44 sm:text-6xl">
                    {testimonial.initials}
                  </span>
                </div>
              )}
              {testimonial.badge ? (
                <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-ink/75 px-3 py-1.5 text-[0.68rem] font-extrabold uppercase tracking-[0.1em] text-white backdrop-blur-md">
                  {testimonial.badge}
                </span>
              ) : null}
            </motion.div>
          );
        })}
      </div>

      <div className="flex min-h-[22rem] flex-col justify-between rounded-[2rem] border border-line bg-white p-6 sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeProfile.id}
            initial={shouldReduceMotion ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, x: -12 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-brand">
              {activeProfile.designation}
            </p>
            <h3 className="mt-3 text-3xl font-extrabold tracking-[-0.05em] text-ink">
              {activeProfile.name}
            </h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {activeProfile.specialties.map((specialty) => (
                <span key={specialty} className="rounded-full bg-sky px-3 py-1.5 text-xs font-bold text-brand-dark">
                  {specialty}
                </span>
              ))}
            </div>
            <p className="mt-7 text-[1.05rem] leading-8 text-ink-soft">{activeProfile.quote}</p>
          </motion.div>
        </AnimatePresence>

        {itemCount > 1 ? <div className="mt-8 flex items-center justify-between gap-5 border-t border-line pt-5">
          <span className="min-w-12 text-center text-xs font-extrabold tracking-[0.08em] text-ink-soft" aria-hidden="true">
            {String(active + 1).padStart(2, "0")} / {String(itemCount).padStart(2, "0")}
          </span>

          <div className="ml-auto flex items-center gap-3">
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Önceki kadro profili"
              className="focus-ring group flex h-11 w-11 items-center justify-center rounded-full border border-line bg-sky text-brand transition-colors hover:border-brand/30 hover:bg-white"
            >
              <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Sonraki kadro profili"
              className="focus-ring group flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-dark"
            >
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div> : null}
      </div>
    </div>
  );
}
