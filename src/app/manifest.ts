import type { MetadataRoute } from "next";
import { getSiteSettings } from "@/sanity/lib/settings";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const settings = await getSiteSettings();
  return {
    name: settings.legalName,
    short_name: settings.name,
    description: settings.description,
    start_url: "/",
    display: "standalone",
    background_color: settings.brand.backgroundColor,
    theme_color: settings.brand.themeColor,
    lang: "tr",
    icons: settings.brand.brandIcon
      ? [{ src: settings.brand.brandIcon, sizes: "512x512" }]
      : [{ src: "/icon", sizes: "64x64", type: "image/png" }],
  };
}
