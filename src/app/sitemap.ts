import type { MetadataRoute } from "next";
import { publicPaths, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({
    url: path === "/" ? site.url : `${site.url}${path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/specializzazioni/") ? 0.7 : 0.6,
  }));
}
