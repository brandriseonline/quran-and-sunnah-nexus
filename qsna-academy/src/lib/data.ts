import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { courseDetails, courseTeachers } from "@/data/course-details";
import { courses } from "@/data/courses";
import { faqs } from "@/data/faqs";
import { globalRegions } from "@/data/global-regions";
import { hadiths } from "@/data/hadiths";
import { learningPaths } from "@/data/learning-paths";
import { teachers } from "@/data/teachers";
import { testimonials } from "@/data/testimonials";
import type {
  Article,
  Category,
  Course,
  CourseDetail,
  Faq,
  GlobalRegion,
  LearningPath,
  SacredText,
  Teacher,
  Testimonial,
} from "@/types";

type FaqGroup = {
  category: string;
  items: Faq[];
};

export async function getCategories(): Promise<Category[]> {
  return categories;
}

export async function getCategoryById(id: string): Promise<Category | undefined> {
  return categories.find((category) => category.id === id);
}

export async function getCategoryBySlug(slug: string): Promise<Category | undefined> {
  return categories.find((category) => category.slug === slug);
}

export async function getHadithById(id: string): Promise<SacredText | undefined> {
  return hadiths.find((hadith) => hadith.id === id);
}

export async function getSacredTextById(id: string): Promise<SacredText | undefined> {
  return hadiths.find((item) => item.id === id);
}

export async function getCourses(): Promise<Course[]> {
  return courses;
}

export async function getCoursesByCategory(categoryId: string): Promise<Course[]> {
  return courses.filter((course) => course.categoryId === categoryId);
}

export async function getFeaturedCourses(): Promise<Course[]> {
  return courses.filter((course) => course.featured);
}

export async function getCourseBySlug(slug: string): Promise<Course | undefined> {
  return courses.find((course) => course.slug === slug);
}

export async function getCourseDetailBySlug(slug: string): Promise<CourseDetail | undefined> {
  return courseDetails.find((detail) => detail.slug === slug);
}

export async function getCourseTeacherSlug(slug: string): Promise<string | undefined> {
  return courseTeachers[slug];
}

export async function getCoursesBySlugs(slugs: string[]): Promise<Course[]> {
  return slugs
    .map((slug) => courses.find((course) => course.slug === slug))
    .filter((course): course is Course => Boolean(course));
}

export async function getLearningPaths(): Promise<LearningPath[]> {
  return learningPaths;
}

export async function getLearningPathBySlug(slug: string): Promise<LearningPath | undefined> {
  return learningPaths.find((path) => path.slug === slug);
}

export async function getTeachers(): Promise<Teacher[]> {
  return teachers;
}

export async function getTeacherBySlug(slug: string): Promise<Teacher | undefined> {
  return teachers.find((teacher) => teacher.slug === slug);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return testimonials;
}

export async function getArticles(): Promise<Article[]> {
  return articles;
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  return articles.find((article) => article.slug === slug);
}

export async function getGlobalRegions(): Promise<GlobalRegion[]> {
  return globalRegions;
}

export async function getGlobalRegionBySlug(slug: string): Promise<GlobalRegion | undefined> {
  return globalRegions.find((region) => region.slug === slug);
}

export async function getFaqGroups(): Promise<FaqGroup[]> {
  const groups = new Map<string, Faq[]>();

  for (const faq of faqs) {
    const items = groups.get(faq.category) ?? [];
    items.push(faq);
    groups.set(faq.category, items);
  }

  return Array.from(groups, ([category, items]) => ({ category, items }));
}
