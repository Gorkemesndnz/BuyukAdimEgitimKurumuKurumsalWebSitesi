import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, description, align = "left", children }: { eyebrow: string; title: ReactNode; description?: string; align?: "left" | "center"; children?: ReactNode }) {
  return (
    <div className={`${align === "center" ? "mx-auto items-center text-center" : "items-start text-left"} flex max-w-2xl flex-col gap-4`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      {description ? <p className="max-w-xl text-[1.05rem] leading-7 text-ink-soft">{description}</p> : null}
      {children}
    </div>
  );
}
