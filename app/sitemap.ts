import type { MetadataRoute } from "next";
import { indexableRoutes, origin } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexableRoutes.map((path) => ({ url: `${origin}${path}` }));
}
