import type { Metadata } from "next";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { ArrowRight, BookOpen, Compass, HeartHandshake, Sparkles } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { CtaSection } from "@/components/sections/cta";
import { FaqList } from "@/components/sections/faq-list";
import { HeroHadith } from "@/components/sections/hero-hadith";
import { TestimonialCard } from "@/components/sections/testimonial-card";
import { CourseCard } from "@/components/courses/course-card";
import { buttonVariants } from "@/components/ui/button";
import { getCurrentLocale, getT } from "@/i18n/server";
import {
  getCategories,
  getFaqGroups,
  getFeaturedCourses,
  getHadithById,
  getLearningPaths,
  getTestimonials,
} from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { faqPageSchema } from "@/lib/structured-data";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const l = locale === "ur" || locale === "ar" ? locale : "en";
  const { getDictionaryByLocale } = await import("@/i18n/dictionaries");
  const { createTranslator } = await import("@/i18n/translate");
  const t = createTranslator(getDictionaryByLocale(l));
  return await pageMetadata(t("metadata.homeTitle"), t("metadata.description"), "/", {
    locale: l,
    keywords: t("metadata.homeKeywords"),
  });
}

export default async function Home() {
  const locale = await getCurrentLocale();
  const t = await getT();
  const [categories, featuredCourses, paths, testimonials, faqGroups, featuredHadith] =
    await Promise.all([
      getCategories(locale),
      getFeaturedCourses(locale),
      getLearningPaths(locale),
      getTestimonials(locale),
      getFaqGroups(locale),
      getHadithById("quran-studies", locale),
    ]);

  const benefits = [
    { icon: BookOpen, title: t("home.benefits.structured.title"), text: t("home.benefits.structured.text") },
    { icon: HeartHandshake, title: t("home.benefits.guidance.title"), text: t("home.benefits.guidance.text") },
    { icon: Compass, title: t("home.benefits.paths.title"), text: t("home.benefits.paths.text") },
    { icon: Sparkles, title: t("home.benefits.identity.title"), text: t("home.benefits.identity.text") },
  ];

  return (
    <>
      <PageHero
        eyebrow={t("home.hero.eyebrow")}
        title={t("home.hero.title")}
        description={t("home.hero.description")}
        top={featuredHadith ? <HeroHadith hadith={featuredHadith} compact /> : undefined}
      >
        <Link href="/courses" className={buttonVariants({ size: "lg" })}>
          {t("home.hero.exploreCourses")} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
        <Link href="/free-trial" className={buttonVariants({ variant: "outline", size: "lg" })}>
          {t("home.hero.bookTrial")}
        </Link>
      </PageHero>

      <section className="container-qsna py-16">
        <SectionHeading
          eyebrow={t("home.welcome.eyebrow")}
          title={t("home.welcome.title")}
          description={t("home.welcome.description")}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div key={benefit.title} className="surface p-6">
                <Icon className="size-6 text-brand-emerald" aria-hidden="true" />
                <h3 className="mt-4 font-heading text-lg font-semibold">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{benefit.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-card/60 py-16">
        <div className="container-qsna">
          <SectionHeading
            eyebrow={t("home.disciplines.eyebrow")}
            title={t("home.disciplines.title")}
            description={t("home.disciplines.description")}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/courses/category/${category.slug}`}
                className="surface group p-5"
              >
                <h3 className="font-semibold group-hover:text-brand-emerald">{category.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{category.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-qsna py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow={t("home.featured.eyebrow")}
            title={t("home.featured.title")}
            description={t("home.featured.description")}
          />
          <Link href="/courses" className="pb-8 text-sm font-semibold text-brand-emerald hover:underline">
            {t("home.featured.viewAll")}
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCourses.map((course) => (
            <CourseCard
              key={course.slug}
              course={course}
            />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card/60 py-16">
        <div className="container-qsna">
          <SectionHeading
            eyebrow={t("home.paths.eyebrow")}
            title={t("home.paths.title")}
            description={t("home.paths.description")}
          />
          <div className="grid gap-6 md:grid-cols-3">
            {paths.map((path, index) => (
              <article key={path.slug} className="surface flex h-full flex-col p-6">
                <p className="eyebrow">{t("home.paths.label", { number: String(index + 1).padStart(2, "0") })}</p>
                <h3 className="mt-2 font-heading text-xl font-semibold">{path.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{path.summary}</p>
                <ol className="mt-5 space-y-2 text-sm">
                  {path.steps.map((step, stepIndex) => (
                    <li key={step.title} className="flex gap-2">
                      <span className="font-semibold text-brand-emerald">{stepIndex + 1}.</span>
                      <span>{step.title}</span>
                    </li>
                  ))}
                </ol>
                <Link
                  href={`/learning-paths/${path.slug}`}
                  className="mt-auto pt-6 text-sm font-semibold text-brand-emerald hover:underline"
                >
                  {t("home.paths.viewDetails")}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-qsna py-16">
        <div className="grid gap-8 rounded-3xl border border-brand-emerald/12 bg-white/70 p-8 shadow-sm lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <SectionHeading
              eyebrow={t("home.faculty.eyebrow")}
              title={t("home.faculty.title")}
              description={t("home.faculty.description")}
            />
          </div>
          <div className="lg:pb-8">
            <p className="text-sm leading-7 text-muted-foreground sm:text-base">
              {t("home.faculty.body")}
            </p>
            <Link
              href="/teachers"
              className={buttonVariants({ size: "lg", className: "mt-6 bg-brand-emerald text-white hover:bg-brand-emerald/90" })}
            >
              {t("home.faculty.cta")} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/60 py-16">
        <div className="container-qsna">
          <SectionHeading
            eyebrow={t("home.reviews.eyebrow")}
            title={t("home.reviews.title")}
            description={t("home.reviews.description")}
          />
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.slice(0, 2).map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-qsna py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading
            eyebrow={t("home.faq.eyebrow")}
            title={t("home.faq.title")}
            description={t("home.faq.description")}
          />
          <FaqList groups={faqGroups.slice(0, 2)} />
        </div>
      </section>

      <CtaSection
        title={t("home.cta.title")}
        description={t("home.cta.description")}
      />
      <PageStructuredData
        path="/"
        title="metadata.homeTitle"
        description="metadata.description"
        extras={[faqPageSchema(faqGroups.slice(0, 2).flatMap((group) => group.items))].filter(
          (schema): schema is Record<string, unknown> => Boolean(schema)
        )}
      />
    </>
  );
}
