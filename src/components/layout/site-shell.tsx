import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Header } from "./header";
import { MobileContactBar } from "./mobile-contact-bar";

export function SiteShell({ children }: { children: ReactNode }) {
  return <div className="page-shell"><Header /><main>{children}</main><Footer /><MobileContactBar /></div>;
}
