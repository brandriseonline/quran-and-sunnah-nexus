import { getCurrentLocale } from "@/i18n/server";
import type { Metadata } from "next";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { ArrowRight, BookOpen, Compass, Sparkles } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { HeroHadith } from "@/components/sections/hero-hadith";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getFeaturedCourses, getSacredTextById } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";

export async function generateMetadata(): Promise<Metadata> {
  return await pageMetadata(
  "Explore Islam",
  "A gentle starting point for learners new to Quran, Sunnah and Islamic studies.",
  "/explore-islam"
);
};

const startingPoints = [
  {
    icon: Compass,
    title: "Start with questions",
    description: "Begin with the questions you already have, in a calm and respectful setting.",
  },
  {
    icon: BookOpen,
    title: "Build a foundation",
    description: "Move through short, structured lessons before choosing a longer study path.",
  },
  {
    icon: Sparkles,
    title: "Grow steadily",
    description: "Use the 3-day free trial to agree a realistic pace and a clear next step.",
  },
];

export default async function ExploreIslamPage() {
  const locale = await getCurrentLocale();
  const [courses, hadith] = await Promise.all([
    getFeaturedCourses(locale),
    getSacredTextById("hadith-sunnah", locale),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Explore Islam"
        title="Begin with a calm, guided introduction"
        description="A welcoming route for new learners who want to understand the Quran, the Sunnah and the basics of Islamic belief and practice."
      >
        <Button asChild size="lg" className="bg-brand-gold text-brand-ivory hover:bg-brand-gold/90">
          <Link href="/free-trial">
            Book a free trial <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </PageHero>

      {hadith && (
        <section className="border-b border-brand-emerald bg-brand-emerald py-8">
          <div className="container-qsna">
            <HeroHadith hadith={hadith} compact />
          </div>
        </section>
      )}

      <section className="container-qsna py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {startingPoints.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="surface p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-emerald/10 text-brand-emerald">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-heading text-xl font-semibold text-foreground">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
            </Card>
          ))}
        </div>

        <div data-reveal="up" className="mt-16 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-gold uppercase">Suggested first courses</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold text-foreground">A simple way into the catalogue</h2>
          </div>
          <Button variant="outline" asChild>
            <Link href="/courses">
              See all courses <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <Card key={course.slug} className="surface flex flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-heading text-lg font-semibold text-foreground">{course.title}</h3>
              </div>
              <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{course.summary}</p>
              <Button variant="link" asChild className="mt-5 justify-start px-0 text-brand-emerald">
                <Link href={`/courses/${course.slug}`}>
                  View course <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </Card>
          ))}
        </div>
      </section>
      <PageStructuredData
        path="/explore-islam"
        title="Explore Islam"
        description="A gentle starting point for learners new to Quran, Sunnah and Islamic studies."
        trail={[{ name: "Explore Islam" }]}
      />
    </>
  );
}
