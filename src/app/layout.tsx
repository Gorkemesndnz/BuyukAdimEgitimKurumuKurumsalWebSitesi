import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteShell } from "@/components/layout/site-shell";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/seo/json-ld";
import { SanityLive } from "@/sanity/lib/live";
import { getSiteSettings } from "@/sanity/lib/settings";

const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const playfairDisplay = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = `${settings.name} | Eğitim ve Rehabilitasyon Merkezi`;
  return {
    metadataBase: new URL(settings.siteUrl),
    title: {default: title, template: `%s | ${settings.name}`},
    description: settings.description,
    alternates: {canonical: settings.siteUrl},
    keywords: ["özel eğitim", "rehabilitasyon", "fizyoterapi", "otizm", "Amasya"],
    openGraph: {type: "website", locale: "tr_TR", siteName: settings.name, title, description: settings.description, url: settings.siteUrl, images: [{url: "/opengraph-image", width: 1200, height: 630, alt: settings.legalName}]},
    twitter: {card: "summary_large_image", title, description: settings.description, images: ["/opengraph-image"]},
  };
}

export const viewport: Viewport = { themeColor: "#007a92", colorScheme: "light" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const settings = await getSiteSettings();
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    name: settings.legalName,
    description: settings.description,
    ...(settings.phoneDisplay ? {telephone: settings.phoneDisplay} : {}),
    ...(settings.email ? {email: settings.email} : {}),
    address: {"@type": "PostalAddress", streetAddress: settings.address, addressCountry: "TR"},
    url: settings.siteUrl,
    logo: `${settings.siteUrl}/icon`,
    image: `${settings.siteUrl}/opengraph-image`,
    ...(typeof settings.latitude === "number" && typeof settings.longitude === "number" ? {geo: {"@type": "GeoCoordinates", latitude: settings.latitude, longitude: settings.longitude}} : {}),
    areaServed: {"@type": "AdministrativeArea", name: "Amasya"},
  };
  return (
    <html lang="tr" data-scroll-behavior="smooth" className={cn("font-sans", plusJakartaSans.variable, playfairDisplay.variable)}>
      <body>
        <JsonLd data={organizationSchema} />
        <SiteShell settings={settings}>{children}</SiteShell>
        <SanityLive />
      </body>
    </html>
  );
}
