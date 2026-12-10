import { siteUrl, source } from "@/lib/source";
import type { MetadataRoute } from "next";

// Static export: the sitemap is emitted once at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/playground", ...source.getPages().map((page) => page.url)].map((path) => ({
    url: new URL(path, siteUrl).toString(),
  }));
}
