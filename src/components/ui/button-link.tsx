import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./icon";
import { resolveSafeUrl } from "@/lib/safe-url";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light" | "text";
  icon?: boolean;
  className?: string;
  target?: string;
};

const variants = {
  primary: "bg-brand text-white shadow-[0_12px_24px_rgba(0,122,146,0.22)] hover:bg-brand-dark",
  secondary: "border border-brand/20 bg-white text-brand-dark hover:border-brand/45 hover:bg-sky",
  light: "bg-white text-brand-dark hover:bg-sky",
  text: "text-brand hover:text-brand-dark",
};

export function ButtonLink({ href, children, variant = "primary", icon = false, className = "", target }: Props) {
  const safeHref = resolveSafeUrl(href, { allow: ["internal", "https", "tel", "mailto"] });
  if (!safeHref) return null;
  return (
    <Link href={safeHref} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined} className={`focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-extrabold transition-colors ${variants[variant]} ${className}`}>
      {children}
      {icon ? <Icon name="arrow" className="h-4 w-4" /> : null}
    </Link>
  );
}
