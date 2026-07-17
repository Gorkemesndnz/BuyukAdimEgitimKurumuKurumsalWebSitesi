import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { RecoveryScreen } from "@/components/feedback/recovery-screen";

export default function NotFound() {
  return <RecoveryScreen eyebrow="404 · Yolumuzu yeniden bulalım" title="Bu sayfayı bulamadık." description="Aradığınız içerik taşınmış veya henüz hazır olmayabilir. Ana sayfadan veya hizmet alanlarımızdan devam edebilirsiniz." actions={<><ButtonLink href="/" icon>Ana sayfaya dön</ButtonLink><Link href="/hizmetler" className="focus-ring inline-flex min-h-12 items-center rounded-full border border-brand/20 bg-white px-5 text-sm font-extrabold text-brand-dark hover:bg-sky">Hizmetleri incele</Link></>} />;
}
