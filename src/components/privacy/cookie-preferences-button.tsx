"use client";

import { useConsent } from "./consent-provider";

export function CookiePreferencesButton({ label = "Çerez tercihleri" }: { label?: string }) {
  const { openPreferences } = useConsent();

  return (
    <button type="button" onClick={openPreferences} className="focus-ring text-left font-semibold transition hover:text-white">
      {label}
    </button>
  );
}
