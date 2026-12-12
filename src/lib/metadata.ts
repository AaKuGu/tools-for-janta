import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

type PageMetadataInput = {
  /** Page title; the layout template appends the site name. Use { absolute } to skip the template. */
  title: string | { absolute: string };
  description: string;
  /** Route path starting with "/", e.g. "/percentage-calculator". */
  path: string;
  noindex?: boolean;
};

/**
 * Builds per-page metadata where canonical and og:url share one absolute URL.
 * Page-level `openGraph` replaces the layout's wholesale, so shared OG fields are repeated here.
 */
export function createPageMetadata({
  title,
  description,
  path,
  noindex = false,
}: PageMetadataInput): Metadata {
  const url = new URL(path, siteConfig.url).toString();
  const ogTitle =
    typeof title === "string"
      ? `${title} | ${siteConfig.name}`
      : title.absolute;

  return {
    title,
    description,
    alternates: { canonical: url },
    ...(noindex
      ? { robots: { index: false, follow: false } }
      : {}),
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      url,
      title: ogTitle,
      description,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} - Tools for YouTube Creators`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: ["/og-image.png"],
    },
  };
}
