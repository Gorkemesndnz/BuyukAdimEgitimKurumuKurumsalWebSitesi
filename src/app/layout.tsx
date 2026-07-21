import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteShell } from "@/components/layout/site-shell";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { cn } from "@/lib/utils";
import { JsonLd } from "@/components/seo/json-ld";
import { SanityLive } from "@/sanity/lib/live";
import { getSiteSettings } from "@/sanity/lib/settings";
import { getSiteShell } from "@/sanity/lib/site-shell";

const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const playfairDisplay = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = `${settings.name} | Eğitim ve Rehabilitasyon Merkezi`;
  const socialImage = settings.brand.seoImage || "/opengraph-image";
  return {
    metadataBase: new URL(settings.siteUrl),
    title: {default: title, template: `%s | ${settings.name}`},
    description: settings.description,
    alternates: {canonical: settings.siteUrl},
    keywords: ["özel eğitim", "rehabilitasyon", "fizyoterapi", "otizm", "Amasya"],
    openGraph: {type: "website", locale: "tr_TR", siteName: settings.name, title, description: settings.description, url: settings.siteUrl, images: [{url: socialImage, width: 1200, height: 630, alt: settings.legalName}]},
    twitter: {card: "summary_large_image", title, description: settings.description, images: [socialImage]},
    ...(settings.brand.brandIcon ? {icons: {icon: settings.brand.brandIcon, apple: settings.brand.brandIcon}} : {}),
  };
}

export async function generateViewport(): Promise<Viewport> {
  const settings = await getSiteSettings();
  return {themeColor: settings.brand.themeColor, colorScheme: "light"};
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const shell = await getSiteShell();
  const settings = shell.site;
  const schemaLogo = settings.brand.brandIcon || settings.brand.primaryLogo || `${settings.siteUrl}/icon`;
  const schemaImage = settings.brand.seoImage || `${settings.siteUrl}/opengraph-image`;
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    name: settings.legalName,
    description: settings.description,
    ...(settings.phoneDisplay ? {telephone: settings.phoneDisplay} : {}),
    ...(settings.email ? {email: settings.email} : {}),
    address: {"@type": "PostalAddress", streetAddress: settings.address, addressCountry: "TR"},
    url: settings.siteUrl,
    logo: schemaLogo,
    image: schemaImage,
    ...(typeof settings.latitude === "number" && typeof settings.longitude === "number" ? {geo: {"@type": "GeoCoordinates", latitude: settings.latitude, longitude: settings.longitude}} : {}),
    areaServed: {"@type": "AdministrativeArea", name: "Amasya"},
  };
  return (
    <html lang="tr" data-theme={settings.brand.theme} data-scroll-behavior="smooth" className={cn("font-sans", plusJakartaSans.variable, playfairDisplay.variable)}>
      <body>
        <JsonLd data={organizationSchema} />
        <SiteShell shell={shell}>{children}</SiteShell>
        <SanityLive />
      </body>
    </html>
  );
}
