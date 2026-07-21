import type { MetadataRoute } from "next";
import { getAllArticleMeta } from "@/sanity/lib/posts";
import { getSiteSettings } from "@/sanity/lib/settings";
import { getMarketingSitemapData, getServices } from "@/sanity/lib/marketing";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, site, services, marketing] = await Promise.all([getAllArticleMeta(), getSiteSettings(), getServices(), getMarketingSitemapData()]);
  const staticPages = ["", "/hakkimizda", "/hizmetler", "/kadromuz", "/blog", "/galeri", "/iletisim"];
  const siteUpdatedAt = new Date("2026-07-14T00:00:00Z");
  const pageIds: Record<string, string> = {"": "homePage", "/hakkimizda": "aboutPage", "/hizmetler": "servicesPage", "/kadromuz": "teamPage"};
  const marketingPages = ((marketing as {pages?: Array<{_id?: string; _updatedAt?: string}>} | null)?.pages || []);
  return [
    ...staticPages.map((path) => {const page = marketingPages.find((item) => item._id === pageIds[path]); return { url: `${site.siteUrl}${path}`, lastModified: page?._updatedAt ? new Date(page._updatedAt) : siteUpdatedAt, changeFrequency: path === "/blog" ? "weekly" as const : "monthly" as const }}),
    ...services.map((service) => ({ url: `${site.siteUrl}/hizmetler/${service.slug}`, lastModified: service.updatedAt ? new Date(service.updatedAt) : siteUpdatedAt, changeFrequency: "monthly" as const })),
    ...articles.map((article) => ({ url: `${site.siteUrl}/blog/${article.slug}`, lastModified: new Date(`${article.reviewedAt}T00:00:00Z`), changeFrequency: "monthly" as const })),
  ];
}
