import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { research } from "@/lib/research";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/social-lab/index.html",
    "/laboratory",
    "/laboratory/rpa",
    "/solutions",
    "/pilots",
    "/solutions/geomatch",
    "/rpa",
    "/technology",
    "/technology/route-prediction",
    "/technology/route-prediction/simulator",
    "/technology/network-influence",
    "/technology/conflict-simulation",
    "/technology/agent-fabric",
    "/models",
    "/models/uzuske",
    "/models/local",
    "/research",
    "/careers",
    "/careers/research-affiliates",
    "/careers/research-affiliates/apply",
    ...research.map((p) => `/research/${p.slug}`),
    "/company",
    "/contact",
    "/contact/sales",
    "/developers",
    "/developers/docs",
    "/developers/local",
    "/developers/api",
    "/developers/examples",
    "/capabilities",
    "/capabilities/predictive-systems",
    "/capabilities/applied-ai",
    "/capabilities/data-systems",
    "/capabilities/simulation",
    "/capabilities/model-infrastructure",
  ].map((path) => ({
    url: `https://lapenzer.com${path}`,
    lastModified: (path === "/pilots" || path.startsWith("/careers") || path === "/research") ? "2026-12-03" : path === "/technology/agent-fabric" ? "2026-11-05" : "2026-10-28",
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path === "/rpa" ? 0.9 : 0.7,
  }));
}
