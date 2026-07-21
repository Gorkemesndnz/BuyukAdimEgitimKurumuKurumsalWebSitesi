"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";

type TurnstileApi = {
  render: (container: HTMLElement, options: Record<string, unknown>) => string;
  remove: (widgetId: string) => void;
  reset: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export function TurnstileWidget({
  siteKey,
  resetKey,
  onTokenChange,
}: {
  siteKey: string;
  resetKey: number;
  onTokenChange: (token: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const callbackRef = useRef(onTokenChange);
  const [scriptReady, setScriptReady] = useState(false);
  const isE2e = process.env.NEXT_PUBLIC_E2E_TEST_MODE === "1";

  useEffect(() => {
    callbackRef.current = onTokenChange;
  }, [onTokenChange]);

  const renderWidget = useCallback(() => {
    if (!containerRef.current || !window.turnstile || widgetIdRef.current) return;
    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      sitekey: siteKey,
      action: "contact-form",
      theme: "light",
      size: "flexible",
      appearance: "interaction-only",
      callback: (token: string) => callbackRef.current(token),
      "expired-callback": () => callbackRef.current(""),
      "error-callback": () => callbackRef.current(""),
    });
  }, [siteKey]);

  useEffect(() => {
    if (isE2e) {
      callbackRef.current("e2e-turnstile-token");
      return;
    }
    if (scriptReady) renderWidget();
    return () => {
      if (widgetIdRef.current && window.turnstile) window.turnstile.remove(widgetIdRef.current);
      widgetIdRef.current = null;
    };
  }, [isE2e, renderWidget, scriptReady]);

  useEffect(() => {
    if (isE2e) {
      callbackRef.current("e2e-turnstile-token");
      return;
    }
    if (widgetIdRef.current && window.turnstile) window.turnstile.reset(widgetIdRef.current);
  }, [isE2e, resetKey]);

  if (isE2e) return <div data-testid="turnstile-test-widget" aria-hidden="true" />;

  return (
    <div className="min-h-16 rounded-xl border border-line bg-sky/25 p-3" aria-label="Güvenlik doğrulaması">
      <Script
        id="cloudflare-turnstile"
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
        onError={() => onTokenChange("")}
      />
      <div ref={containerRef} className="min-w-0" />
      {!scriptReady ? <p className="text-xs font-bold text-ink-soft" role="status">Güvenlik doğrulaması hazırlanıyor…</p> : null}
    </div>
  );
}
