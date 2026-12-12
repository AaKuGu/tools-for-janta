export type Tool = {
  name: string;
  slug: string;
  description: string;
  category: string;
  isLive: boolean;
};

// Legacy calculator routes are preserved in the app for now, but they are
// not creator-facing tools and must not appear in the directory or sitemap.
export const tools: Tool[] = [];
