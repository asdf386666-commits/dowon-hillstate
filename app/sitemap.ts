import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { LAST_UPDATED, SITE_PAGES } from "@/lib/site";

export const dynamic = "force-static";

/** 서브 페이지별 우선순위 (분양 조건·방문예약·평면도가 핵심 전환 페이지) */
const PRIORITY: Record<string, number> = {
  "/overview": 0.8,
  "/location": 0.8,
  "/units": 0.9,
  "/benefit": 0.9,
  "/visit": 0.9,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${LAST_UPDATED}T00:00:00+09:00`);
  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "daily",
      priority: 1,
    },
    ...SITE_PAGES.map((p) => ({
      url: `${SITE_URL}${p.path}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: PRIORITY[p.path] ?? 0.8,
    })),
  ];
}
