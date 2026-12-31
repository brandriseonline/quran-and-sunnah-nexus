import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { getArticles, getCategories, getCourses, getGlobalRegions, getLearningPaths } from "@/lib/data";
import { localizedUrl } from "@/lib/site-url";

const INDEXABLE_STATIC_ROUTES = [
  { path: "", changeFrequency: "weekly" as const, priority: 1 },
  { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/courses", changeFrequency: "weekly" as const, priority: 0.9 },
  { path: "/explore-islam", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/learning-paths", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/global-classes", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/teachers", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/pricing", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/free-trial", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/how-it-works", changeFrequency: "monthly" as const, priority: 0.6 },
  { path: "/testimonials", changeFrequency: "monthly" as const, priority: 0.6 },
  { path: "/blog", changeFrequency: "weekly" as const, priority: 0.7 },
  { path: "/student-resources", changeFrequency: "monthly" as const, priority: 0.6 },
  { path: "/faq", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/privacy-policy", changeFrequency: "yearly" as const, priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly" as const, priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, courses, paths, articles, regions] = await Promise.all([
    getCategories("en"),
    getCourses("en"),
    getLearningPaths("en"),
    getArticles("en"),
    getGlobalRegions("en"),
  ]);
  const lastModified = new Date();

  const dynamicRoutes = [
    ...categories.map((category) => ({
      path: `/courses/category/${category.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...courses.map((course) => ({
      path: `/courses/${course.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...paths.map((path) => ({
      path: `/learning-paths/${path.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...articles.map((article) => ({
      path: `/blog/${article.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...regions.map((region) => ({
      path: `/global-classes/${region.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  const routes = [...INDEXABLE_STATIC_ROUTES, ...dynamicRoutes];

  const entries: MetadataRoute.Sitemap = [];
  for (const locale of locales) {
    for (const route of routes) {
      const url = localizedUrl(locale, route.path);
      if (!url) continue;
      const languages: Record<string, string> = {};
      for (const alternate of locales) {
        const alternateUrl = localizedUrl(alternate, route.path);
        if (alternateUrl) languages[alternate] = alternateUrl;
      }
      entries.push({
        url,
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        ...(Object.keys(languages).length === locales.length ? { alternates: { languages } } : {}),
      });
    }
  }
  return entries;
}
