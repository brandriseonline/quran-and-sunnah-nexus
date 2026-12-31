import type { Metadata } from "next";
import Image from "next/image";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";

export async function generateMetadata(): Promise<Metadata> {
  return await pageMetadata(
  "Learning Paths",
  "Discover a structured learning journey designed to help you grow in Quran, Arabic and Islamic knowledge.",
  "/learning-paths"
);
};

const paths = [
  {
    number: "01",
    title: "Quran Foundations",
    description: "Start learning Quran from the basics.",
    image: "/Gemini_Generated_Image_tiq0artiq0artiq0.jpg",
    alt: "Quran Foundations learning path",
  },
  {
    number: "02",
    title: "Arabic Learning",
    description: "Understand Arabic language.",
    image: "/Gemini_Generated_Image_p07u1gp07u1gp07u.jpg",
    alt: "Arabic Learning learning path",
  },
  {
    number: "03",
    title: "Islamic Knowledge",
    description: "Explore Quran, Hadith and Seerah.",
    image: "/Gemini_Generated_Image_2geekb2geekb2gee.jpg",
    alt: "Islamic Knowledge learning path",
  },
  {
    number: "04",
    title: "Personal Development",
    description: "Develop Islamic manners and character.",
    image: "/Gemini_Generated_Image_7o42ef7o42ef7o42.jpg",
    alt: "Personal Development learning path",
  },
];

const steps = [
  {
    number: "1",
    title: "Choose your path",
    description: "Select a journey based on your goals.",
  },
  {
    number: "2",
    title: "Start with the basics",
    description: "Begin with the recommended first course.",
  },
  {
    number: "3",
    title: "Learn with qualified teachers",
    description: "Attend structured online classes.",
  },
  {
    number: "4",
    title: "Progress step by step",
    description: "Complete courses and move forward.",
  },
];

export default function LearningPathsPage() {
  return (
    <>
      <PageHero
        eyebrow="Quran & Sunnah Nexus Academy"
        title="Your Journey Towards Islamic Knowledge"
        description="Discover a structured learning journey designed to help you grow in Quran, Arabic and Islamic knowledge. Find the right path for your learning goals."
      >
        <Link href="/contact" className={buttonVariants({ size: "lg" })}>
          Contact Our Academy <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="container-qsna py-14">
        <SectionHeading
          eyebrow="Choose Your Path"
          title="Find the right learning journey for you"
          description="Select a path that matches your goals and start learning step by step."
        />
        <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2">
          {paths.map((path) => (
            <article key={path.title} className="surface flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[4/3] bg-brand-emerald/10">
                <Image
                  src={path.image}
                  alt={path.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-col px-5 py-4">
                <h2 className="font-heading text-xl font-semibold">{path.title}</h2>
                <p className="mt-1 text-sm leading-5 text-muted-foreground">{path.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card/60 py-14">
        <div className="container-qsna">
          <SectionHeading
            eyebrow="How It Works"
            title="Your Learning Journey"
            description="A simple path from your first class to steady progress."
          />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="surface p-6">
                <div className="flex size-10 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-brand-emerald">
                  {step.number}
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-qsna py-16">
        <div className="surface mx-auto max-w-3xl p-8 text-center sm:p-10">
          <p className="eyebrow">Not Sure Where to Begin?</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold">Our team can help you find the right learning path.</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            Share your goals and current level, and we will guide you to a suitable starting point.
          </p>
          <Link href="/contact" className={buttonVariants({ size: "lg", className: "mt-8" })}>
            Contact Our Academy <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
      <PageStructuredData
        path="/learning-paths"
        title="Learning Paths"
        description="Discover a structured learning journey designed to help you grow in Quran, Arabic and Islamic knowledge."
        trail={[{ name: "Learning Paths" }]}
      />
    </>
  );
}
