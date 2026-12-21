import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, HeartHandshake, Sparkles } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { CtaSection } from "@/components/sections/cta";
import { FaqList } from "@/components/sections/faq-list";
import { HeroHadith } from "@/components/sections/hero-hadith";
import { TestimonialCard } from "@/components/sections/testimonial-card";
import { CourseCard } from "@/components/courses/course-card";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/data/site-config";
import {
  getCategories,
  getFaqGroups,
  getFeaturedCourses,
  getHadithById,
  getLearningPaths,
  getTestimonials,
} from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("Home", siteConfig.description);

export default async function Home() {
  const [categories, featuredCourses, paths, testimonials, faqGroups, featuredHadith] =
    await Promise.all([
      getCategories(),
      getFeaturedCourses(),
      getLearningPaths(),
      getTestimonials(),
      getFaqGroups(),
      getHadithById("quran-studies"),
    ]);

  const benefits = [
    {
      icon: BookOpen,
      title: "Structured learning",
      text: "Clear starting points and a sensible order for each subject.",
    },
    {
      icon: HeartHandshake,
      title: "Patient guidance",
      text: "A calm, one-to-one approach with room for questions.",
    },
    {
      icon: Compass,
      title: "Learning paths",
      text: "See how individual courses can connect over time.",
    },
    {
      icon: Sparkles,
      title: "Original identity",
      text: "A considered QSNA design with restrained Islamic geometric accents.",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Online Quran & Islamic Studies"
        title="Learn the Quran and Sunnah with clarity and care"
        description="One-to-one online classes, structured learning paths and qualified teachers — a calm, trustworthy place to begin your journey."
        top={featuredHadith ? <HeroHadith hadith={featuredHadith} compact /> : undefined}
      >
        <Link href="/courses" className={buttonVariants({ size: "lg" })}>
          Explore courses <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <Link href="/free-trial" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Book a free trial
        </Link>
      </PageHero>

      <section className="container-qsna py-16">
        <SectionHeading
          eyebrow="Welcome"
          title="A thoughtful place to begin"
          description="QSNA offers a calm, trustworthy environment for learners and families. Explore courses, meet the faculty, and see how each learning path can fit your goals."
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
            eyebrow="Disciplines"
            title="Areas of study"
            description="The catalogue is organised into key areas of study, each with its own dedicated page."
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
            eyebrow="Featured"
            title="Featured courses"
            description="A selection of courses from across the catalogue."
          />
          <Link href="/courses" className="pb-8 text-sm font-semibold text-brand-emerald hover:underline">
            View all courses →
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
            eyebrow="Learning paths"
            title="Structured routes through the material"
            description="Structured sequences show how courses can be ordered into a longer journey."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {paths.map((path, index) => (
              <article key={path.slug} className="surface flex h-full flex-col p-6">
                <p className="eyebrow">Path {String(index + 1).padStart(2, "0")}</p>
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
                  View path details →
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
              eyebrow="Faculty"
              title="Our Esteemed and Qualified Faculty"
              description="A collective team of qualified scholars and Islamic educators committed to authentic learning, clear guidance, and steady student care."
            />
          </div>
          <div className="lg:pb-8">
            <p className="text-sm leading-7 text-muted-foreground sm:text-base">
              At QSNA, students learn under a qualified academic teaching team focused on sound
              understanding, good character, and practical application of the Quran and Sunnah.
            </p>
            <Link
              href="/teachers"
              className={buttonVariants({ size: "lg", className: "mt-6 bg-brand-emerald text-white hover:bg-brand-emerald/90" })}
            >
              Explore Our Faculty <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/60 py-16">
        <div className="container-qsna">
          <SectionHeading
            eyebrow="Student feedback"
            title="What our students say"
            description="Read feedback from learners studying Quran, Arabic and Islamic studies with the academy."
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
            eyebrow="FAQ"
            title="Common questions"
            description="A preview of the categorised, expandable FAQ. The full list is available on the FAQ page."
          />
          <FaqList groups={faqGroups.slice(0, 2)} />
        </div>
      </section>

      <CtaSection
        title="Ready to explore the academy?"
        description="Have a question or ready to begin? Book a free trial and see how the classes feel."
      />
    </>
  );
}
