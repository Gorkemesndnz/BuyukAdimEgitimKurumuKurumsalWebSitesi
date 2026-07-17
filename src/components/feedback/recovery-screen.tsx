import Link from "next/link";
import type { ReactNode } from "react";
import { BrandEmblem } from "@/components/ui/brand-emblem";

type RecoveryScreenProps = {
  eyebrow: string;
  title: string;
  description: string;
  actions: ReactNode;
};

export function RecoveryScreen({ eyebrow, title, description, actions }: RecoveryScreenProps) {
  return (
    <section className="feedback-surface relative flex min-h-[70vh] items-center justify-center overflow-hidden px-5 pb-16 pt-36 text-center">
      <div aria-hidden="true" className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[2.5rem] border-brand/10" />
      <div aria-hidden="true" className="dot-grid absolute bottom-[12%] left-[8%] h-28 w-40 opacity-25" />
      <div className="relative max-w-xl">
        <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-[2rem] border border-white/70 bg-white/85 shadow-[0_20px_55px_rgba(0,93,115,0.13)]">
          <BrandEmblem className="h-16 w-16" />
        </span>
        <p className="eyebrow mt-7 justify-center">{eyebrow}</p>
        <h1 className="heading-page mt-4 text-ink">{title}</h1>
        <p className="body-lead mx-auto mt-5 max-w-lg text-ink-soft">{description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">{actions}</div>
        <Link href="/iletisim" className="focus-ring mt-6 inline-flex text-sm font-extrabold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
          Yardıma mı ihtiyacınız var? Bize ulaşın
        </Link>
      </div>
    </section>
  );
}
