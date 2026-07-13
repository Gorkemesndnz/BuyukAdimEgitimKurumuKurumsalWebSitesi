"use client";

import { useEffect } from "react";
import { Icon } from "@/components/ui/icon";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {}, []);
  return <section className="container-page flex min-h-[65vh] flex-col items-center justify-center pb-16 pt-36 text-center"><span className="flex h-20 w-20 items-center justify-center rounded-[2rem] bg-sky text-brand"><Icon name="heart" className="h-10 w-10" /></span><p className="mt-7 text-sm font-extrabold uppercase tracking-[.13em] text-brand">Bir sorun oluştu</p><h1 className="mt-3 text-4xl font-extrabold tracking-[-.06em] text-ink">Tekrar deneyelim.</h1><p className="mt-5 max-w-md text-ink-soft">Beklenmeyen bir hata oluştu. Sayfayı yeniden deneyebilir veya ana sayfaya dönebilirsiniz.</p><div className="mt-8 flex gap-3"><button type="button" onClick={reset} className="focus-ring min-h-12 rounded-full bg-brand px-5 text-sm font-extrabold text-white">Tekrar dene</button><a href="/" className="focus-ring inline-flex min-h-12 items-center rounded-full border border-line px-5 text-sm font-extrabold text-brand-dark">Ana sayfa</a></div></section>;
}
