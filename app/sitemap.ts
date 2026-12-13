import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/caseStudies";

const BASE = "https://tanvirfarhad.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["/", "/resume", "/evidence"].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));

  const caseStudyRoutes = caseStudies.map((c) => ({
    url: `${BASE}/projects/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...caseStudyRoutes];
}
