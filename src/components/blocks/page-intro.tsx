import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";

export function PageIntro({ eyebrow, title, description, children }: { eyebrow: string; title: ReactNode; description: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-sky pb-16 pt-36 sm:pb-20 sm:pt-40">
      <div className="absolute -right-24 -top-36 h-80 w-80 rounded-full border-[2.5rem] border-brand/10" />
      <div className="absolute bottom-0 left-[10%] h-24 w-36 dot-grid opacity-35" />
      <div className="container-page relative">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-[-0.06em] text-ink sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-soft">{description}</p>
        {children ? <div className="mt-7">{children}</div> : null}
      </div>
      <Icon name="heart" className="absolute bottom-[-2rem] right-[9%] h-24 w-24 text-brand/10 sm:h-36 sm:w-36" />
    </section>
  );
}
