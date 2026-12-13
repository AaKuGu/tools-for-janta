import type { MetadataRoute } from "next";
import { tools } from "@/lib/tools";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const toolPages = tools
    .filter((tool) => tool.isLive)
    .map((tool) => ({
      url: `${siteConfig.url}${tool.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    }));

  const staticPages = ["/about", "/contact", "/privacy", "/terms", "/logs", "/logs/thumbnail-checklist", "/discover", "/tools", "/tools/utm-builder"].map(
    (path) => ({
      url: `${siteConfig.url}${path}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.4,
    }),
  );

  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    ...toolPages,
    ...staticPages,
  ];
}
