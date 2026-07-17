import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Header } from "./header";
import { MobileContactBar } from "./mobile-contact-bar";
import { ConsentProvider } from "@/components/privacy/consent-provider";
import { LaunchOverlay } from "@/components/feedback/launch-overlay";
import { NetworkStatusBanner } from "@/components/feedback/network-status-banner";
import { NavigationHistoryProvider } from "@/components/navigation/navigation-history";

export function SiteShell({ children }: { children: ReactNode }) {
  return <ConsentProvider><NavigationHistoryProvider><LaunchOverlay /><NetworkStatusBanner /><div className="page-shell"><a href="#main-content" className="focus-ring fixed left-4 top-4 z-[200] -translate-y-24 rounded-xl bg-white px-4 py-3 font-extrabold text-brand-dark shadow-lg transition-transform focus:translate-y-0">Ana içeriğe geç</a><Header /><main id="main-content" tabIndex={-1}>{children}</main><Footer /><MobileContactBar /></div></NavigationHistoryProvider></ConsentProvider>;
}
