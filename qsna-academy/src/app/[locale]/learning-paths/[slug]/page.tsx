import { getCurrentLocale } from "@/i18n/server";
import type { Metadata } from "next";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { CtaSection } from "@/components/sections/cta";
import { buttonVariants } from "@/components/ui/button";
import { getCoursesBySlugs, getLearningPathBySlug, getLearningPaths } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";

type PathDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const paths = await getLearningPaths("en");
  return paths.map((path) => ({ slug: path.slug }));
}

export async function generateMetadata({ params }: PathDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getCurrentLocale();
  const path = await getLearningPathBySlug(slug, locale);
  if (!path)
    return await pageMetadata("Path not found", "The requested learning path could not be found.", `/learning-paths/${slug}`, {
      noIndex: true,
    });
  return await pageMetadata(path.title, path.summary, `/learning-paths/${path.slug}`);
}

export default async function LearningPathDetailPage({ params }: PathDetailProps) {
  const { slug } = await params;
  const locale = await getCurrentLocale();
  const path = await getLearningPathBySlug(slug, locale);
  if (!path) notFound();

  const stepSlugs = path.steps
    .map((step) => step.courseSlug)
    .filter((value): value is string => Boolean(value));
  const linkedCourses = await getCoursesBySlugs(stepSlugs, locale);

  return (
    <>
      <PageHero eyebrow="Learning path" title={path.title} description={path.summary}>
        <Link href="/learning-paths" className={buttonVariants({ variant: "outline", size: "lg" })}>
          <ArrowLeft className="size-4" aria-hidden="true" /> All paths
        </Link>
        <Link href="/free-trial" className={buttonVariants({ size: "lg" })}>
          Ask about this path
        </Link>
      </PageHero>

      <section className="container-qsna grid gap-10 py-14 lg:grid-cols-[1fr_320px]">
        <div>
          <SectionHeading eyebrow="Sequence" title="Step-by-step route" />
          <ol className="space-y-4">
            {path.steps.map((step, index) => {
              const linked = linkedCourses.find((course) => course.slug === step.courseSlug);
              return (
                <li key={step.title} className="surface flex gap-4 p-5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-brand-emerald">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium">{step.title}</p>
                    {linked ? (
                      <Link
                        href={`/courses/${linked.slug}`}
                        className="mt-1 inline-block text-sm text-brand-emerald hover:underline"
                      >
                        View course details →
                      </Link>
                    ) : (
                      <p className="mt-1 text-xs text-muted-foreground">Placeholder step — course to be confirmed</p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <aside className="surface h-fit p-6">
          <h2 className="font-heading text-xl font-semibold">Path overview</h2>
          <dl className="mt-5 space-y-4 text-sm">
            <div>
              <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Intended learner</dt>
              <dd className="mt-1">{path.audience}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Steps</dt>
              <dd className="mt-1">{path.steps.length}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Format</dt>
              <dd className="mt-1">Guided online study path</dd>
            </div>
          </dl>
          <p className="mt-6 flex gap-2 text-xs text-muted-foreground">
            <Check className="size-4 shrink-0 text-brand-emerald" aria-hidden="true" />
            Course links open the reusable detail template.
          </p>
        </aside>
      </section>

      <CtaSection
        title="Want help choosing a path?"
        description="Send an enquiry describing your current level and goals, and the academy can help you choose a suitable starting point."
      />
      <PageStructuredData
        path={`/learning-paths/${path.slug}`}
        title={path.title}
        description={path.summary}
        trail={[{ name: "Learning Paths", path: "/learning-paths" }, { name: path.title }]}
      />
    </>
  );
}
