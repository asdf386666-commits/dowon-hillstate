import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { LAST_UPDATED } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(`${LAST_UPDATED}T00:00:00+09:00`),
      changeFrequency: "daily",
      priority: 1,
    },
  ];
}
