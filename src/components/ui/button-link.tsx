import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./icon";
import { resolveSafeUrl } from "@/lib/safe-url";
import { buttonBaseClass, buttonVariantClasses, type ButtonVariant } from "./button-styles";

type Props = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: boolean;
  className?: string;
  target?: string;
};

export function ButtonLink({ href, children, variant = "primary", icon = false, className = "", target }: Props) {
  const safeHref = resolveSafeUrl(href, { allow: ["internal", "https", "tel", "mailto"] });
  if (!safeHref) return null;
  return (
    <Link href={safeHref} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined} className={`${buttonBaseClass} ${buttonVariantClasses[variant]} ${className}`}>
      {children}
      {icon ? <Icon name="arrow" className="h-4 w-4" /> : null}
    </Link>
  );
}
