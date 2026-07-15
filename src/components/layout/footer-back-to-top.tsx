"use client";

import { Icon } from "@/components/ui/icon";

export function FooterBackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white text-brand-dark shadow-[0_10px_24px_rgba(0,0,0,0.16)] transition hover:-translate-y-0.5 hover:bg-sky"
      aria-label="Sayfanın başına dön"
      title="Sayfanın başına dön"
    >
      <Icon name="chevron" className="h-5 w-5 -rotate-180" />
    </button>
  );
}
