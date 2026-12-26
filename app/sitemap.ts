import type { MetadataRoute } from "next";
import { pages, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pages).map((p) => ({ url: new URL(p.path, siteUrl).toString() }));
}
