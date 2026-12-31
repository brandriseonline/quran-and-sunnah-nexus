import { getCurrentLocale } from "@/i18n/server";
import type { Metadata } from "next";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { HeroHadith } from "@/components/sections/hero-hadith";
import { CtaSection } from "@/components/sections/cta";
import { CourseCard } from "@/components/courses/course-card";
import { buttonVariants } from "@/components/ui/button";
import { categoryImages } from "@/data/category-images";
import { getCategories, getCategoryBySlug, getCoursesByCategory, getSacredTextById } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";

type CategoryPageProps = {
  params: Promise<{ categorySlug: string }>;
};

export async function generateStaticParams() {
  const categories = await getCategories("en");
  return categories.map((category) => ({ categorySlug: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { categorySlug } = await params;
  const locale = await getCurrentLocale();
  const category = await getCategoryBySlug(categorySlug, locale);
  if (!category)
    return await pageMetadata(
      "Category not found",
      "The requested course category could not be found.",
      `/courses/category/${categorySlug}`,
      { noIndex: true }
    );
  return await pageMetadata(category.name, category.description, `/courses/category/${category.slug}`);
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categorySlug } = await params;
  const locale = await getCurrentLocale();
  const category = await getCategoryBySlug(categorySlug, locale);
  if (!category) notFound();

  const [courses, ayah, hadith] = await Promise.all([
    getCoursesByCategory(category.id, locale),
    category.ayahId ? getSacredTextById(category.ayahId, locale) : Promise.resolve(undefined),
    category.hadithId ? getSacredTextById(category.hadithId, locale) : Promise.resolve(undefined),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Course category"
        title={category.name}
        description={category.description}
        top={ayah ? <HeroHadith hadith={ayah} compact bare /> : undefined}
        backgroundImage={categoryImages[category.slug]}
      >
        <Link href="/courses" className={buttonVariants({ variant: "outline", size: "lg" })}>
          <ArrowLeft className="size-4" aria-hidden="true" /> All courses
        </Link>
        <Link href="/free-trial" className={buttonVariants({ size: "lg" })}>
          Book a free trial
        </Link>
      </PageHero>

      <section className="container-qsna py-14">
        <SectionHeading
          eyebrow="Courses"
          title={category.name}
          description="Select a course to open its detail page."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </section>

      {hadith && (
        <section className="container-qsna pb-14">
          <div className="surface px-6 py-6 sm:px-8">
            <p className="eyebrow">Hadith</p>
            <p dir="rtl" lang="ar" className="mt-3 font-arabic text-xl leading-loose text-foreground sm:text-2xl">
              {hadith.arabic}
            </p>
            <p lang="en" className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
              {hadith.english}
            </p>
            <p className="mt-3 text-xs font-medium tracking-wide text-brand-gold">
              {hadith.references.join(" · ")}
            </p>
          </div>
        </section>
      )}

      <CtaSection
        title="Not sure which course to start with?"
        description="Send an enquiry and the academy can guide you to a suitable starting point."
      />
      <PageStructuredData
        path={`/courses/category/${category.slug}`}
        title={category.name}
        description={category.description}
        trail={[{ name: "Courses", path: "/courses" }, { name: category.name }]}
      />
    </>
  );
}
