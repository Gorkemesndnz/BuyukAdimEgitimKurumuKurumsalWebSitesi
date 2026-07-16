import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";

export function PageIntro({ eyebrow, title, description, children }: { eyebrow: string; title: ReactNode; description: string; children?: ReactNode }) {
  return (
    <section className="page-intro relative isolate overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-40">
      <div aria-hidden="true" className="absolute -right-20 -top-28 z-0 h-64 w-64 rounded-full border-[2rem] border-brand/[0.07] sm:-right-24 sm:-top-36 sm:h-80 sm:w-80 sm:border-[2.5rem]" />
      <div aria-hidden="true" className="dot-grid absolute bottom-0 right-[24%] z-0 h-20 w-28 opacity-20 sm:h-24 sm:w-36 sm:opacity-25" />
      <div className="container-page relative z-10">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="heading-page mt-5 max-w-3xl text-ink">{title}</h1>
        <p className="body-lead mt-5 max-w-2xl text-ink-soft">{description}</p>
        {children ? <div className="mt-7">{children}</div> : null}
      </div>
      <Icon name="heart" className="absolute bottom-[-1.5rem] right-[5%] z-0 h-20 w-20 text-brand/[0.07] sm:bottom-[-2rem] sm:right-[9%] sm:h-36 sm:w-36" />
    </section>
  );
}
