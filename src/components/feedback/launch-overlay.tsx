"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { BrandEmblem } from "@/components/ui/brand-emblem";
import { SpinningText } from "@/components/ui/spinning-text";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const SESSION_KEY = "buyuk-adim-welcome-shown";

export function LaunchOverlay() {
  const reduceMotion = usePrefersReducedMotion();
  // Render the overlay on the server and during hydration so the page never
  // flashes before the first-visit loading screen appears.
  const [isVisible, setIsVisible] = useState(true);

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // Storage can be unavailable in privacy modes.
    }
    setIsVisible(false);
  }, []);

  useLayoutEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) {
        let isMounted = true;
        queueMicrotask(() => {
          if (isMounted) setIsVisible(false);
        });
        return () => {
          isMounted = false;
        };
      }
    } catch {
      // Storage can be unavailable in privacy modes; the overlay still remains dismissible.
    }

    const timer = window.setTimeout(dismiss, reduceMotion ? 900 : 2200);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [dismiss, reduceMotion]);

  useEffect(() => {
    document.body.style.overflow = isVisible ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="launch-overlay fixed inset-0 z-[300] flex items-center justify-center overflow-hidden px-6" role="dialog" aria-modal="true" aria-labelledby="launch-title" aria-describedby="launch-description">
      <div aria-hidden="true" className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[3rem] border-brand/10" />
      <div aria-hidden="true" className="dot-grid absolute bottom-[8%] left-[8%] h-28 w-40 opacity-25" />
      <button type="button" onClick={dismiss} autoFocus className="focus-ring absolute right-5 top-5 rounded-full border border-brand/15 bg-white/75 px-4 py-2 text-xs font-extrabold text-brand-dark backdrop-blur" aria-label="Karşılama ekranını geç">
        Geç
      </button>

      <div className="feedback-enter relative w-full max-w-xl text-center">
        <div className="relative mx-auto flex h-52 w-52 items-center justify-center" aria-hidden="true">
          <span className="absolute inset-[24%] rounded-[2rem] bg-white/90 shadow-[0_24px_70px_rgba(0,93,115,0.18)]" />
          <span className="feedback-pulse absolute inset-[30%] rounded-[1.5rem] bg-sky" />
          <BrandEmblem className="relative z-10 h-20 w-20" />
          <SpinningText className="absolute inset-0 text-[0.62rem] font-extrabold uppercase tracking-[0.13em] text-brand" radius={8.3} duration={22}>
            BİRLİKTE BÜYÜYORUZ • BİRLİKTE İLERLİYORUZ •
          </SpinningText>
        </div>
        <p id="launch-title" className="heading-subsection mt-2 font-display text-ink">
          <TypingAnimation typeSpeed={36}>Özel Büyük Adım</TypingAnimation>
        </p>
        <p id="launch-description" className="mt-3 text-sm font-bold uppercase tracking-[0.14em] text-brand-dark sm:text-base">
          Eğitim ve Rehabilitasyon Merkezi
        </p>
        <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-ink-soft">
          Her bireyin gelişim yolculuğunda sevgi, sabır ve uzmanlıkla yanınızdayız.
        </p>
      </div>
    </div>
  );
}
