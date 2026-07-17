"use client";

import { usePathname, useRouter } from "next/navigation";
import { Icon } from "@/components/ui/icon";
import { useNavigationHistory } from "./navigation-history";

type SmartBackLinkProps = {
  fallbackHref: string;
  fallbackLabel: string;
};

export function SmartBackLink({ fallbackHref, fallbackLabel }: SmartBackLinkProps) {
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
      className="focus-ring group inline-flex min-h-11 items-center gap-2 rounded-full border border-brand/15 bg-white/70 px-4 text-sm font-extrabold text-brand-dark shadow-[0_6px_18px_rgba(0,76,94,0.08)] backdrop-blur transition hover:border-brand/30 hover:bg-white"
    >
      <Icon name="arrow" className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-0.5" />
      Geri
    </button>
  );
}
