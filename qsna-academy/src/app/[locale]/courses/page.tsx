import { getCurrentLocale } from "@/i18n/server";
import type { Metadata } from "next";
import Image from "next/image";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { HeroHadith } from "@/components/sections/hero-hadith";
import { categoryImages } from "@/data/category-images";
import { getCategories, getHadithById } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";

export async function generateMetadata(): Promise<Metadata> {
  return await pageMetadata(
  "Courses",
  "metadata.coursesDescription",
  "/courses",
  { keywords: "metadata.coursesKeywords" }
);
};

export default async function CoursesPage() {
  const locale = await getCurrentLocale();
  const [categories, hadith] = await Promise.all([
    getCategories(locale),
    getHadithById("hadith-sunnah", locale),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Course catalogue"
        title="Six disciplines, thirty-three courses"
        description="Explore the QSNA catalogue across six areas of study, from Quran and Hadith to Fiqh and Arabic. Choose a category to see its courses."
        top={hadith ? <HeroHadith hadith={hadith} compact /> : undefined}
      >
        <Link
          href="/free-trial"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-gold px-5 py-3 text-sm font-semibold text-brand-ivory transition-colors hover:bg-brand-gold/90"
        >
          Book a free trial <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="container-qsna py-12">
        <SectionHeading
          eyebrow="Categories"
          title="Browse by discipline"
          description="Open a category to see all of its courses."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const image = categoryImages[category.slug];
            return (
              <Link
                key={category.id}
                href={`/courses/category/${category.slug}`}
                data-reveal="zoom"
                className="group relative flex aspect-[1274/800] flex-col overflow-hidden rounded-2xl border border-border shadow-[0_18px_50px_-38px_rgba(23,76,58,0.65)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-30px_rgba(23,76,58,0.75)]"
              >
                {image && (
                  <Image
                    src={image}
                    alt={`Illustration representing ${category.name} courses`}
                    fill
                    priority={index < 3}
                    className="object-cover object-bottom origin-bottom scale-[1.06] transition-transform duration-500 ease-out group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 transition-colors duration-300 group-hover:from-black/80 group-hover:via-black/30 group-hover:to-black/5" />
                <div className="relative z-10 mt-auto flex flex-col gap-3 p-5 text-white">
                  <h2 className="font-heading text-lg font-semibold text-white">{category.name}</h2>
                  <p className="line-clamp-2 text-sm leading-6 text-white/85">{category.description}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-gold-light">
                    View courses <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <PageStructuredData
        path="/courses"
        title="Courses"
        description="metadata.coursesDescription"
        trail={[{ name: "Courses" }]}
      />
    </>
  );
}
