import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/profile";
import { detailed } from "@/data/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/cv", ...detailed.map((p) => `/proyek/${p.slug}`)].map((path) => ({ url: siteUrl + path }));
}
