import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { navLinks, siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...navLinks.map((link) => ({
      url: `${siteUrl}${link.href === "/" ? "" : link.href}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: link.href === "/" ? 1 : 0.8,
    })),
    ...projects.map((p) => ({
      url: `${siteUrl}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
