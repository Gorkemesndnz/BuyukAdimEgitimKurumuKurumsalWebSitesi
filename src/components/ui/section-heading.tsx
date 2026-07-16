import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  titleId?: string;
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  titleId,
  children,
}: SectionHeadingProps) {
  return (
    <div
      className={`${align === "center" ? "mx-auto items-center text-center" : "items-start text-left"} flex w-full max-w-3xl flex-col gap-4`}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={titleId} className="heading-section text-ink">
        {title}
      </h2>
      {description ? <p className="body-lead max-w-2xl text-ink-soft">{description}</p> : null}
      {children}
    </div>
  );
}
