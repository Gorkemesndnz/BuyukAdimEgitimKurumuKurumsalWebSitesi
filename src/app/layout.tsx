import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteShell } from "@/components/layout/site-shell";
import { siteConfig } from "@/data/site";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Özel Büyük Adım | Eğitim ve Rehabilitasyon Merkezi",
    template: "%s | Özel Büyük Adım",
  },
  description: siteConfig.description,
  keywords: ["özel eğitim", "rehabilitasyon", "fizyoterapi", "otizm", "Amasya"],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: siteConfig.name,
    title: "Özel Büyük Adım | Eğitim ve Rehabilitasyon Merkezi",
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#007a92", colorScheme: "light" };

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  name: siteConfig.legalName,
  description: siteConfig.description,
  telephone: siteConfig.phoneDisplay,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kirazlıdere Mah. Kadem Sk. No:5",
    addressLocality: "Merkez",
    addressRegion: "Amasya",
    addressCountry: "TR",
  },
  url: siteConfig.siteUrl,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={cn("font-sans", geist.variable)}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
