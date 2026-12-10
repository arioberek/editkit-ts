import { siteUrl } from "@/lib/source";
import type { MetadataRoute } from "next";

// Static export: robots.txt is emitted once at build time.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
