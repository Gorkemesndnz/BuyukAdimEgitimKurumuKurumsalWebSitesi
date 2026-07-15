import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/hakkimizda", "/hizmetler", "/kadromuz", "/blog", "/galeri", "/iletisim"];
  const siteUpdatedAt = new Date("2026-07-14T00:00:00Z");
  return [
    ...staticPages.map((path) => ({ url: `${siteConfig.siteUrl}${path}`, lastModified: siteUpdatedAt, changeFrequency: path === "/blog" ? "weekly" as const : "monthly" as const })),
    ...services.map((service) => ({ url: `${siteConfig.siteUrl}/hizmetler/${service.slug}`, lastModified: siteUpdatedAt, changeFrequency: "monthly" as const })),
    ...articles.map((article) => ({ url: `${siteConfig.siteUrl}/blog/${article.slug}`, lastModified: new Date(`${article.reviewedAt}T00:00:00Z`), changeFrequency: "monthly" as const })),
  ];
}
