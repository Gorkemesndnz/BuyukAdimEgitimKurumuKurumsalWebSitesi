"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icon";

export function FooterBackToTop({ label = "Sayfanın başına dön" }: { label?: string }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setIsVisible(window.scrollY > Math.min(640, window.innerHeight * 0.75));
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="feedback-enter focus-ring fixed bottom-28 right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-brand/15 bg-white/95 text-brand-dark shadow-[0_10px_24px_rgba(0,76,94,0.16)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-sky md:bottom-6 md:right-6"
      aria-label={label}
      title={label}
    >
      <Icon name="chevron" className="h-5 w-5 -rotate-180" />
    </button>
  );
}
