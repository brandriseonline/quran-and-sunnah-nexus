import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Layers,
  ScrollText,
  UserRound,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { CtaSection } from "@/components/sections/cta";
import { CourseCard } from "@/components/courses/course-card";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import {
  getCategoryById,
  getCourseBySlug,
  getCourseDetailBySlug,
  getCourseTeacherSlug,
  getCourses,
  getCoursesByCategory,
  getTeacherBySlug,
} from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { whatsappUrl } from "@/lib/whatsapp";

type CourseDetailProps = {
  params: Promise<{ slug: string }>;
};

const pendingDetails = [
  "Course description and learning outcomes",
  "Duration, schedule and format",
  "Fees and enrolment details",
  "Syllabus and required materials",
  "Assigned teacher",
];

export async function generateStaticParams() {
  const courses = await getCourses();
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: CourseDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const [course, detail] = await Promise.all([
    getCourseBySlug(slug),
    getCourseDetailBySlug(slug),
  ]);
  if (!course) return pageMetadata("Course not found", "The requested course could not be found.");
  return pageMetadata(
    course.title,
    detail?.description ?? course.summary ?? `${course.title} — course details awaiting confirmation.`
  );
}

export default async function CourseDetailPage({ params }: CourseDetailProps) {
  const { slug } = await params;
  const [course, detail, teacherSlug] = await Promise.all([
    getCourseBySlug(slug),
    getCourseDetailBySlug(slug),
    getCourseTeacherSlug(slug),
  ]);
  if (!course) notFound();

  const [category, related, teacher] = await Promise.all([
    getCategoryById(course.categoryId),
    getCoursesByCategory(course.categoryId),
    teacherSlug ? getTeacherBySlug(teacherSlug) : Promise.resolve(undefined),
  ]);
  const relatedCourses = related.filter((item) => item.slug !== course.slug).slice(0, 3);
  const categoryName = category?.name ?? course.categoryId;
  const categoryHref = category ? `/courses/category/${category.slug}` : "/courses";

  const specs = [
    { label: "Level", value: detail?.level ?? "To be confirmed", icon: GraduationCap },
    { label: "Duration", value: detail?.duration ?? "To be confirmed", icon: Clock },
    { label: "Format", value: detail?.format ?? "Live 1-on-1 online", icon: UserRound },
    { label: "Language", value: detail?.language ?? "English and Urdu", icon: BookOpen },
    { label: "Category", value: categoryName, icon: Layers },
  ];

  return (
    <>
      <PageHero
        eyebrow={categoryName}
        title={course.title}
        description={detail?.description ?? course.summary ?? "Course information is being prepared."}
      >
        <Link href={categoryHref} className={buttonVariants({ variant: "outline", size: "lg" })}>
          <ArrowLeft className="size-4" aria-hidden="true" /> Return to Learning Areas
        </Link>
        <Link href="/free-trial" className={buttonVariants({ size: "lg" })}>
          Request a free trial
        </Link>
      </PageHero>

      <section className="container-qsna grid gap-10 py-14 lg:grid-cols-[1fr_330px]">
        <div className="space-y-10">
          {detail ? (
            <>
              <div>
                <SectionHeading eyebrow="Overview" title="Course overview" />
                <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                  {detail.overview}
                </p>
              </div>

              <div className="surface p-6 sm:p-8">
                <p className="eyebrow">Audience</p>
                <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight">
                  Who this course is for
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                  {detail.audience}
                </p>
              </div>

              <div>
                <SectionHeading
                  eyebrow="Outcomes"
                  title="What you will learn"
                  description="By the end of the course, students work toward the following learning outcomes."
                />
                <ul className="grid gap-3 sm:grid-cols-2">
                  {detail.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="surface flex gap-3 p-4 text-sm leading-6 text-muted-foreground"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-5 shrink-0 text-brand-emerald"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <SectionHeading
                  eyebrow="Curriculum"
                  title="Syllabus and modules"
                  description="The course is taught progressively through guided one-to-one lessons."
                />
                <ol className="space-y-4">
                  {detail.modules.map((module, index) => (
                    <li key={module.title} className="surface p-5 sm:p-6">
                      <div className="flex items-start gap-4">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-emerald/10 font-heading text-sm font-semibold text-brand-emerald">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3 className="font-heading text-lg font-semibold leading-7">
                            {module.title}
                          </h3>
                          <p className="mt-1 text-sm leading-6 text-muted-foreground">
                            {module.description}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="surface p-6">
                  <div className="flex items-center gap-3">
                    <ScrollText className="size-5 text-brand-gold" aria-hidden="true" />
                    <h2 className="font-heading text-xl font-semibold">Classical texts</h2>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {detail.texts.map((text) => (
                      <li key={text} className="flex gap-3 text-sm leading-6">
                        <span
                          className="mt-2 size-1.5 shrink-0 rotate-45 bg-brand-gold"
                          aria-hidden="true"
                        />
                        <span className="text-muted-foreground">{text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="surface p-6">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="size-5 text-brand-emerald" aria-hidden="true" />
                    <h2 className="font-heading text-xl font-semibold">Academic details</h2>
                  </div>
                  <dl className="mt-4 space-y-4">
                    <div>
                      <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                        Prerequisites
                      </dt>
                      <dd className="mt-1 text-sm leading-6 text-muted-foreground">
                        {detail.prerequisites}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                        Certificate
                      </dt>
                      <dd className="mt-1 text-sm leading-6 text-muted-foreground">
                        {detail.certificate}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </>
          ) : (
            <div>
              <SectionHeading eyebrow="Course information" title="Details pending client confirmation" />
              <ul className="space-y-3">
                {pendingDetails.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6">
                    <span
                      className="mt-2 size-1.5 shrink-0 rotate-45 bg-brand-gold"
                      aria-hidden="true"
                    />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:h-fit">
          <div className="surface p-6">
            <h2 className="font-heading text-xl font-semibold">Course specifications</h2>
            <dl className="mt-5 space-y-4">
              {specs.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex gap-3">
                  <Icon className="mt-0.5 size-4 shrink-0 text-brand-emerald" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                      {label}
                    </dt>
                    <dd className="mt-0.5 text-sm">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {teacher && (
            <div className="surface p-6">
              <p className="eyebrow">Your instructor</p>
              <div className="mt-4 flex items-center gap-4">
                <Image
                  src={teacher.image}
                  alt={teacher.imageAlt}
                  width={64}
                  height={64}
                  className="size-16 rounded-full border border-border object-cover"
                />
                <div>
                  <h2 className="font-heading text-lg font-semibold">{teacher.name}</h2>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">{teacher.title}</p>
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {teacher.specializations.slice(0, 3).map((item) => (
                  <li key={item} className="flex gap-2 text-xs leading-5 text-muted-foreground">
                    <span
                      className="mt-2 size-1 shrink-0 rotate-45 bg-brand-gold"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/teachers/${teacher.slug}`}
                className={buttonVariants({
                  variant: "outline",
                  size: "sm",
                  className: "mt-5 w-full",
                })}
              >
                View teacher profile
              </Link>
            </div>
          )}

          <div className="surface p-6">
            <h2 className="font-heading text-xl font-semibold">Ask about this course</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Book a free trial or send an enquiry about the course, schedule or teacher preference.
            </p>
            <Link href="/free-trial" className={buttonVariants({ size: "lg", className: "mt-5 w-full" })}>
              Open trial form
            </Link>
            <a
              href={whatsappUrl(`Assalam-o-Alaikum! I would like to ask about ${course.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "lg", className: "mt-3 w-full" })}
            >
              <WhatsAppIcon className="size-4" aria-hidden="true" /> Ask on WhatsApp
            </a>
          </div>
        </aside>
      </section>

      {relatedCourses.length > 0 && (
        <section className="border-t border-border bg-card/60 py-14">
          <div className="container-qsna">
            <SectionHeading eyebrow="Continue" title={`More ${categoryName} courses`} />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedCourses.map((item) => (
                <CourseCard key={item.slug} course={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection
        title="Want guidance choosing a course?"
        description="Send an enquiry describing what you would like to study and the academy can advise on a starting point."
      />
    </>
  );
}
