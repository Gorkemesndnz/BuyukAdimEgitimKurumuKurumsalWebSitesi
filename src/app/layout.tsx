import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteShell } from "@/components/layout/site-shell";
import { siteConfig } from "@/data/site";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/seo/json-ld";

const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const playfairDisplay = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Özel Büyük Adım | Eğitim ve Rehabilitasyon Merkezi",
    template: "%s | Özel Büyük Adım",
  },
  description: siteConfig.description,
  alternates: { canonical: siteConfig.siteUrl },
  keywords: ["özel eğitim", "rehabilitasyon", "fizyoterapi", "otizm", "Amasya"],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: siteConfig.name,
    title: "Özel Büyük Adım | Eğitim ve Rehabilitasyon Merkezi",
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteConfig.legalName }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Özel Büyük Adım | Eğitim ve Rehabilitasyon Merkezi",
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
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
  logo: `${siteConfig.siteUrl}/icon`,
  image: `${siteConfig.siteUrl}/opengraph-image`,
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.663887,
    longitude: 35.847048,
  },
  areaServed: { "@type": "AdministrativeArea", name: "Amasya" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" data-scroll-behavior="smooth" className={cn("font-sans", plusJakartaSans.variable, playfairDisplay.variable)}>
      <body>
        <JsonLd data={organizationSchema} />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
