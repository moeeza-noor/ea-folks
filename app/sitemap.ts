import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getArticles } from "@/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/enterprise-architecture", "/services", "/industries", "/approach", "/about", "/insights", "/contact", "/privacy"];
  return [
    ...pages.map((p) => ({
      url: `${site.url}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : p === "/privacy" ? 0.2 : 0.8,
    })),
    // Only published articles are listed; sample content is excluded and noindexed.
    ...getArticles()
      .filter((a) => a.status === "published")
      .map((a) => ({ url: `${site.url}/insights/${a.slug}`, lastModified: new Date(a.date), changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
