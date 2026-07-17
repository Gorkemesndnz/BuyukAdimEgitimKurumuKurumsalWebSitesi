"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

type TypingAnimationProps = {
  children: string;
  className?: string;
  delay?: number;
  typeSpeed?: number;
  showCursor?: boolean;
};

export function TypingAnimation({ children, className, delay = 180, typeSpeed = 42, showCursor = true }: TypingAnimationProps) {
  const reduceMotion = usePrefersReducedMotion();
  const [visibleCharacters, setVisibleCharacters] = useState(reduceMotion ? children.length : 0);

  useEffect(() => {
    let interval: number | undefined;
    if (reduceMotion) return;

    const startTimer = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setVisibleCharacters((current) => {
          if (current >= Array.from(children).length) {
            if (interval) window.clearInterval(interval);
            return current;
          }
          return current + 1;
        });
      }, typeSpeed);
    }, delay);

    return () => {
      window.clearTimeout(startTimer);
      if (interval) window.clearInterval(interval);
    };
  }, [children, delay, reduceMotion, typeSpeed]);

  const renderedCharacters = reduceMotion ? Array.from(children).length : visibleCharacters;
  const isComplete = renderedCharacters >= Array.from(children).length;

  return (
    <span className={cn("inline-block", className)} aria-label={children}>
      <span aria-hidden="true">{Array.from(children).slice(0, renderedCharacters).join("")}</span>
      {showCursor && !isComplete ? <span aria-hidden="true" className="typing-cursor ml-0.5 text-aqua">|</span> : null}
    </span>
  );
}
