import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/percentage-calculator",
        "/discount-calculator",
        "/age-calculator",
        "/gst-calculator",
        "/emi-calculator",
        "/loan-calculator",
        "/compound-interest-calculator",
      ],
    },

    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
