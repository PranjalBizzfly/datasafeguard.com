import type { MetadataRoute } from "next";
import { allRoutes } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes().map((r) => ({ url: `${SITE_URL}${r.path === "/" ? "" : r.path}`, changeFrequency: "monthly", priority: r.path === "/" ? 1 : r.group === "Site" ? 0.8 : 0.6 }));
}
