"use client";

import { usePathname, useRouter } from "next/navigation";
import { Icon } from "@/components/ui/icon";
import { useNavigationHistory } from "./navigation-history";

type SmartBackLinkProps = {
  fallbackHref: string;
  fallbackLabel: string;
  label?: string;
};

export function SmartBackLink({ fallbackHref, fallbackLabel, label = "Geri" }: SmartBackLinkProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { getPreviousInternalPath } = useNavigationHistory();

  const goBack = () => {
    const previousPath = getPreviousInternalPath();
    if (previousPath && previousPath !== pathname) {
      router.back();
      return;
    }
    router.push(fallbackHref);
  };

  return (
    <button
      type="button"
      onClick={goBack}
      aria-label={`Önceki sayfaya dön. Doğrudan girişte ${fallbackLabel}.`}
      className="focus-ring group inline-flex min-h-11 items-center gap-2 px-1 text-sm font-extrabold text-brand-dark transition-colors hover:text-brand"
    >
      <Icon name="arrow" className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-0.5" />
      {label}
    </button>
  );
}
