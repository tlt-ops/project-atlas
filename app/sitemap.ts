import type { MetadataRoute } from "next";

import { navigationItems } from "@/content/navigation";
import { projects } from "@/content/projects";
import { researchItems } from "@/content/research";
import { locales, siteConfig } from "@/content/site";
import { localizedPath } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = locales.flatMap((locale) =>
    navigationItems.map((item) => ({
      url: `${siteConfig.url}${localizedPath(locale, item.href)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: item.href === "/" ? 1 : 0.75
    }))
  );

  const projectRoutes = locales.flatMap((locale) =>
    projects.map((project) => ({
      url: `${siteConfig.url}${localizedPath(locale, `/projects/${project.slug}`)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.72
    }))
  );

  const researchRoutes = locales.flatMap((locale) =>
    researchItems.map((item) => ({
      url: `${siteConfig.url}${localizedPath(locale, `/research/${item.slug}`)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.68
    }))
  );

  return [...staticRoutes, ...projectRoutes, ...researchRoutes];
}
