import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { services } from "@/data/content";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/hakkimizda", "/hizmetler", "/kadromuz", "/blog", "/galeri", "/iletisim"];
  return [
    ...staticPages.map((path) => ({ url: `${siteConfig.siteUrl}${path}`, lastModified: new Date() })),
    ...services.map((service) => ({ url: `${siteConfig.siteUrl}/hizmetler/${service.slug}`, lastModified: new Date() })),
    ...articles.map((article) => ({ url: `${siteConfig.siteUrl}/blog/${article.slug}`, lastModified: new Date() })),
  ];
}
