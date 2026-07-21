"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export function HoverBorderGradient({
  children,
  containerClassName,
  className,
  as: Tag = "div",
  duration = 2.4,
  ...props
}: React.PropsWithChildren<{
  as?: React.ElementType;
  containerClassName?: string;
  className?: string;
  duration?: number;
} & React.HTMLAttributes<HTMLElement>>) {
  const [active, setActive] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <Tag
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocusCapture={() => setActive(true)}
      onBlurCapture={(event: React.FocusEvent<HTMLElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActive(false);
      }}
      className={cn(
        "relative w-full overflow-hidden rounded-xl bg-brand/40 p-px transition-colors duration-300 has-[:disabled]:bg-brand/20",
        containerClassName,
      )}
      {...props}
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[110%] z-0 bg-[conic-gradient(from_90deg,transparent_0deg,var(--theme-accent-soft)_70deg,var(--color-brand)_125deg,var(--color-theme-on-dark)_170deg,transparent_230deg)]"
        animate={{
          opacity: active ? 1 : 0,
          rotate: active && !reduceMotion ? 360 : 0,
        }}
        transition={{
          opacity: { duration: 0.2 },
          rotate: { duration, ease: "linear", repeat: active && !reduceMotion ? Infinity : 0 },
        }}
      />
      <div className={cn("relative z-10 w-full rounded-[calc(0.75rem-1px)] bg-white", className)}>
        {children}
      </div>
    </Tag>
  );
}
