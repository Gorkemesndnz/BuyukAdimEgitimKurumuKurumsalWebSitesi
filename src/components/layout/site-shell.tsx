import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Header } from "./header";
import { MobileContactBar } from "./mobile-contact-bar";
import { ConsentProvider } from "@/components/privacy/consent-provider";
import { NetworkStatusBanner } from "@/components/feedback/network-status-banner";
import { NavigationHistoryProvider } from "@/components/navigation/navigation-history";
import type { ResolvedSiteShell } from "@/sanity/lib/site-shell";

export function SiteShell({ children, shell }: { children: ReactNode; shell: ResolvedSiteShell }) {
  return <ConsentProvider><NavigationHistoryProvider><NetworkStatusBanner /><div className="page-shell"><a href="#main-content" className="focus-ring fixed left-4 top-4 z-[200] -translate-y-24 rounded-xl bg-white px-4 py-3 font-extrabold text-brand-dark shadow-lg transition-transform focus:translate-y-0">Ana içeriğe geç</a><Header settings={shell.site} navigation={shell.navigation} /><main id="main-content" tabIndex={-1}>{children}</main><Footer settings={shell.site} navigation={shell.navigation} footer={shell.footer} /><MobileContactBar actions={shell.navigation.mobileQuickActions} /></div></NavigationHistoryProvider></ConsentProvider>;
}
