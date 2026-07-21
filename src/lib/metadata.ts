import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  site?: {siteUrl: string; name: string};
};

export function createPageMetadata({ title, description, path, image = "/opengraph-image", type = "website", site = siteConfig }: PageMetadata): Metadata {
  const url = new URL(path, site.siteUrl).toString();
  const imageUrl = new URL(image, site.siteUrl).toString();

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      locale: "tr_TR",
      siteName: site.name,
      title,
      description,
      url,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
