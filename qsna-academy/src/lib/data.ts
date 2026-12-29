import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { courseDetails } from "@/data/course-details";
import { courses } from "@/data/courses";
import { faqs } from "@/data/faqs";
import { getGlobalRegions as getGlobalRegionsLocalized } from "@/data/global-regions";
import { hadiths } from "@/data/hadiths";
import { learningPaths } from "@/data/learning-paths";
import { testimonials } from "@/data/testimonials";
import type { Locale } from "@/i18n/config";
import { localizeData } from "@/i18n/localize-data";
import type {
  Article,
  Category,
  Course,
  CourseDetail,
  Faq,
  GlobalRegion,
  LearningPath,
  SacredText,
  Testimonial,
} from "@/types";

type FaqGroup = {
  category: string;
  items: Faq[];
};

const localeOf = (locale?: Locale): Locale => locale ?? "en";

export async function getCategories(locale?: Locale): Promise<Category[]> {
  return localizeData(categories, localeOf(locale));
}

export async function getCategoryById(id: string, locale?: Locale): Promise<Category | undefined> {
  return (await getCategories(locale)).find((category) => category.id === id);
}

export async function getCategoryBySlug(slug: string, locale?: Locale): Promise<Category | undefined> {
  return (await getCategories(locale)).find((category) => category.slug === slug);
}

export async function getHadithById(id: string, locale?: Locale): Promise<SacredText | undefined> {
  return localizeData(hadiths.find((hadith) => hadith.id === id), localeOf(locale));
}

export async function getSacredTextById(id: string, locale?: Locale): Promise<SacredText | undefined> {
  return getHadithById(id, locale);
}

export async function getCourses(locale?: Locale): Promise<Course[]> {
  return localizeData(courses, localeOf(locale));
}

export async function getCoursesByCategory(categoryId: string, locale?: Locale): Promise<Course[]> {
  return (await getCourses(locale)).filter((course) => course.categoryId === categoryId);
}

export async function getFeaturedCourses(locale?: Locale): Promise<Course[]> {
  return (await getCourses(locale)).filter((course) => course.featured);
}

export async function getCourseBySlug(slug: string, locale?: Locale): Promise<Course | undefined> {
  return (await getCourses(locale)).find((course) => course.slug === slug);
}

export async function getCourseDetailBySlug(slug: string, locale?: Locale): Promise<CourseDetail | undefined> {
  return localizeData(courseDetails.find((detail) => detail.slug === slug), localeOf(locale));
}

export async function getCoursesBySlugs(slugs: string[], locale?: Locale): Promise<Course[]> {
  const all = await getCourses(locale);
  return slugs
    .map((slug) => all.find((course) => course.slug === slug))
    .filter((course): course is Course => Boolean(course));
}

export async function getLearningPaths(locale?: Locale): Promise<LearningPath[]> {
  return localizeData(learningPaths, localeOf(locale));
}

export async function getLearningPathBySlug(slug: string, locale?: Locale): Promise<LearningPath | undefined> {
  return (await getLearningPaths(locale)).find((path) => path.slug === slug);
}

export async function getTestimonials(locale?: Locale): Promise<Testimonial[]> {
  return localizeData(testimonials, localeOf(locale));
}

export async function getArticles(locale?: Locale): Promise<Article[]> {
  return localizeData(articles, localeOf(locale));
}

export async function getArticleBySlug(slug: string, locale?: Locale): Promise<Article | undefined> {
  return (await getArticles(locale)).find((article) => article.slug === slug);
}

export async function getGlobalRegions(locale?: Locale): Promise<GlobalRegion[]> {
  return getGlobalRegionsLocalized(localeOf(locale));
}

export async function getGlobalRegionBySlug(slug: string, locale?: Locale): Promise<GlobalRegion | undefined> {
  return getGlobalRegionsLocalized(localeOf(locale)).find((region) => region.slug === slug);
}

export async function getFaqGroups(locale?: Locale): Promise<FaqGroup[]> {
  const localizedFaqs = localizeData(faqs, localeOf(locale));
  const groups = new Map<string, Faq[]>();

  for (const faq of localizedFaqs) {
    const items = groups.get(faq.category) ?? [];
    items.push(faq);
    groups.set(faq.category, items);
  }

  return Array.from(groups, ([category, items]) => ({ category, items }));
}
