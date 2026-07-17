"use client";

import { BrandEmblem } from "@/components/ui/brand-emblem";
import { SpinningText } from "@/components/ui/spinning-text";

type BrandLoaderProps = {
  variant?: "inline" | "panel" | "screen";
  message?: string;
  className?: string;
};

export function BrandLoader({ variant = "panel", message = "İçerik hazırlanıyor…", className = "" }: BrandLoaderProps) {
  if (variant === "inline") {
    return (
      <span className={`inline-flex items-center gap-2 ${className}`} role="status" aria-live="polite">
        <span className="brand-loader-ring relative inline-flex h-5 w-5 items-center justify-center rounded-full border border-current/25" aria-hidden="true">
          <BrandEmblem className="h-3.5 w-3.5" />
        </span>
        <span>{message}</span>
      </span>
    );
  }

  const isScreen = variant === "screen";

  return (
    <div className={`${isScreen ? "min-h-[70vh] pt-28" : "min-h-64"} feedback-surface flex items-center justify-center px-6 ${className}`} role="status" aria-live="polite" aria-label={message}>
      <div className="text-center">
        <div className={`${isScreen ? "h-40 w-40" : "h-32 w-32"} relative mx-auto flex items-center justify-center`} aria-hidden="true">
          <span className="absolute inset-[22%] rounded-[1.6rem] bg-white/85 shadow-[0_18px_45px_rgba(0,93,115,0.14)]" />
          <span className="feedback-pulse absolute inset-[28%] rounded-[1.25rem] bg-sky" />
          <BrandEmblem className={`${isScreen ? "h-16 w-16" : "h-12 w-12"} relative z-10`} />
          <SpinningText className={`${isScreen ? "text-[0.57rem]" : "text-[0.5rem]"} absolute inset-0 font-extrabold uppercase tracking-[0.12em] text-brand`} radius={isScreen ? 7.1 : 6.4}>
            ÖZEL BÜYÜK ADIM • EĞİTİM VE REHABİLİTASYON •
          </SpinningText>
        </div>
        <p className="mt-4 text-sm font-extrabold text-brand-dark">{message}</p>
        <p className="mt-1 text-xs text-ink-soft">Sizin için özenle hazırlanıyor.</p>
      </div>
    </div>
  );
}
