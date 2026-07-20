"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Footprints } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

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
const SWIPE_THRESHOLD_PX = 48;

export function AnimatedTestimonials({
  testimonials,
  autoplay = false,
  intervalMs = 6500,
  className,
}: AnimatedTestimonialsProps) {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = usePrefersReducedMotion();
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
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

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStart.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;

    const horizontalDistance = event.clientX - start.x;
    const verticalDistance = event.clientY - start.y;
    if (Math.abs(horizontalDistance) < SWIPE_THRESHOLD_PX || Math.abs(horizontalDistance) <= Math.abs(verticalDistance)) return;

    if (horizontalDistance < 0) showNext();
    else showPrevious();
  };

  return (
    <div
      className={cn("mt-10 grid gap-6 md:gap-9 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-14", className)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div
        data-testid="team-profile-visual"
        className="relative mx-auto h-[clamp(16rem,64vw,20rem)] w-full max-w-xl touch-pan-y md:h-[26rem]"
        role="group"
        aria-label="Kadro profili görseli. Yatay kaydırarak profiller arasında geçebilirsiniz."
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => { pointerStart.current = null; }}
      >
        {testimonials.map((testimonial, index) => {
          const isActive = index === active;
          const rotation = rotations[index % rotations.length];

          return (
            <div
              key={testimonial.id}
              className="pointer-events-none absolute inset-0 origin-bottom overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_24px_60px_rgba(0,93,115,0.14)] transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none"
              aria-hidden="true"
              style={{
                zIndex: isActive ? 20 : itemCount - index,
                opacity: isActive ? 1 : shouldReduceMotion ? 0 : 0.34,
                transform: shouldReduceMotion
                  ? "none"
                  : `translateX(${isActive ? 0 : index % 2 === 0 ? -12 : 12}px) scale(${isActive ? 1 : 0.93}) rotate(${isActive ? 0 : rotation}deg)`,
              }}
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
            </div>
          );
        })}
        {itemCount > 1 ? <>
          <button data-testid="team-profile-previous" type="button" onClick={showPrevious} aria-label="Önceki kadro profili" className="focus-ring absolute bottom-5 left-1 z-30 flex h-11 w-11 items-center justify-center text-white drop-shadow-[0_2px_4px_rgba(0,36,45,0.85)] transition-colors hover:bg-white/10 active:bg-white/15 md:hidden">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button data-testid="team-profile-next" type="button" onClick={showNext} aria-label="Sonraki kadro profili" className="focus-ring absolute bottom-5 right-1 z-30 flex h-11 w-11 items-center justify-center text-white drop-shadow-[0_2px_4px_rgba(0,36,45,0.85)] transition-colors hover:bg-white/10 active:bg-white/15 md:hidden">
            <ArrowRight className="h-5 w-5" />
          </button>
        </> : null}
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col justify-between rounded-[2rem] border border-line bg-white p-5 md:min-h-[22rem] md:p-8">
          <div key={activeProfile.id} className={shouldReduceMotion ? "" : "testimonial-copy-enter"}>
              <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-brand">
                {activeProfile.designation}
              </p>
              <h3 className="heading-section mt-3 text-ink">
                {activeProfile.name}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {activeProfile.specialties.map((specialty) => (
                  <span key={specialty} className="rounded-full bg-sky px-3 py-1.5 text-xs font-bold text-brand-dark">
                    {specialty}
                  </span>
                ))}
              </div>
              <p className="body-lead mt-7 text-ink-soft">{activeProfile.quote}</p>
          </div>
        </div>

        {itemCount > 1 ? <div className="hidden justify-end gap-3 md:flex">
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
        </div> : null}
      </div>
    </div>
  );
}
