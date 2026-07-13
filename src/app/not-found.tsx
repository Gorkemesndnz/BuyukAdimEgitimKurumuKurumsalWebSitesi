import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";

export default function NotFound() {
  return <section className="container-page flex min-h-[65vh] flex-col items-center justify-center pb-16 pt-36 text-center"><span className="flex h-20 w-20 items-center justify-center rounded-[2rem] bg-sky text-brand"><Icon name="route" className="h-10 w-10" /></span><p className="mt-7 text-sm font-extrabold uppercase tracking-[.13em] text-brand">404</p><h1 className="mt-3 text-4xl font-extrabold tracking-[-.06em] text-ink sm:text-6xl">Bu sayfayı bulamadık.</h1><p className="mt-5 max-w-md text-ink-soft">Aradığınız içerik taşınmış veya henüz hazır olmayabilir. Ana sayfadan devam edebilirsiniz.</p><div className="mt-8"><ButtonLink href="/" icon>Ana sayfaya dön</ButtonLink></div></section>;
}
