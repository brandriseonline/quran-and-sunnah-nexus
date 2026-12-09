import type { MetadataRoute } from "next";
import { getArticles, getCourses, getGlobalRegions, getLearningPaths, getTeachers } from "@/lib/data";

const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [courses, paths, teachers, articles, regions] = await Promise.all([
    getCourses(),
    getLearningPaths(),
    getTeachers(),
    getArticles(),
    getGlobalRegions(),
  ]);

  const staticRoutes = [
    "",
    "/about",
    "/courses",
    "/explore-islam",
    "/learning-paths",
    "/global-classes",
    "/teachers",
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
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  return [
    ...staticRoutes,
    ...courses.map((course) => ({
      url: `${baseUrl}/courses/${course.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...paths.map((path) => ({
      url: `${baseUrl}/learning-paths/${path.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...teachers.map((teacher) => ({
      url: `${baseUrl}/teachers/${teacher.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...articles.map((article) => ({
      url: `${baseUrl}/blog/${article.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...regions.map((region) => ({
      url: `${baseUrl}/global-classes/${region.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
