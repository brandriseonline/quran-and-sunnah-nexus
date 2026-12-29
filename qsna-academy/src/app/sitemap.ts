import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { getArticles, getCourses, getGlobalRegions, getLearningPaths } from "@/lib/data";

const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [courses, paths, articles, regions] = await Promise.all([
    getCourses("en"),
    getLearningPaths("en"),
    getArticles("en"),
    getGlobalRegions("en"),
  ]);

  const staticRoutes = [
    "",
    "/about",
    "/courses",
    "/explore-islam",
    "/learning-paths",
    "/global-classes",
    "/pricing",
    "/free-trial",
    "/how-it-works",
    "/testimonials",
    "/blog",
    "/student-resources",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];
  const dynamicRoutes = [
    ...courses.map((course) => `/courses/${course.slug}`),
    ...paths.map((path) => `/learning-paths/${path.slug}`),
    ...articles.map((article) => `/blog/${article.slug}`),
    ...regions.map((region) => `/global-classes/${region.slug}`),
  ];

  return locales.flatMap((locale) =>
    [...staticRoutes, ...dynamicRoutes].map((route) => ({
      url: `${baseUrl}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
    }))
  );
}
