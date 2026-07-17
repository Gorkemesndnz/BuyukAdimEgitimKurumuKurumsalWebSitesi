"use client";

import Link from "next/link";
import { RecoveryScreen } from "@/components/feedback/recovery-screen";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <RecoveryScreen eyebrow="Bir sorun oluştu" title="Birlikte tekrar deneyelim." description="İçerik şu anda görüntülenemedi. Sayfayı yeniden deneyebilir veya ana sayfaya güvenle dönebilirsiniz." actions={<><button type="button" onClick={reset} className="focus-ring min-h-12 rounded-full bg-brand px-5 text-sm font-extrabold text-white hover:bg-brand-dark">Tekrar dene</button><Link href="/" className="focus-ring inline-flex min-h-12 items-center rounded-full border border-brand/20 bg-white px-5 text-sm font-extrabold text-brand-dark hover:bg-sky">Ana sayfa</Link></>} />;
}
