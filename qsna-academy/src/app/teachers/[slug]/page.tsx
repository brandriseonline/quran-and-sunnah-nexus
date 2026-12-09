import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getTeacherBySlug, getTeachers } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

type TeacherDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const teachers = await getTeachers();
  return teachers.map((teacher) => ({ slug: teacher.slug }));
}

export async function generateMetadata({ params }: TeacherDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const teacher = await getTeacherBySlug(slug);
  if (!teacher) return pageMetadata("Profile not found", "The requested profile could not be found.");
  return pageMetadata(teacher.name, teacher.summary);
}

export default async function TeacherDetailPage({ params }: TeacherDetailProps) {
  const { slug } = await params;
  const teacher = await getTeacherBySlug(slug);
  if (!teacher) notFound();

  return (
    <>
      <PageHero eyebrow="Faculty profile" title={teacher.name} description={teacher.title}>
        <Link href="/teachers" className={buttonVariants({ variant: "outline", size: "lg" })}>
          <ArrowLeft className="size-4" aria-hidden="true" /> All teachers
        </Link>
      </PageHero>

      <section className="container-qsna grid gap-10 py-14 lg:grid-cols-[320px_1fr]">
        <aside className="surface h-fit overflow-hidden lg:sticky lg:top-24">
          <div className="relative aspect-[4/4.5] bg-brand-emerald/10">
            <Image
              src={teacher.image}
              alt={teacher.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 320px"
              priority
            />
          </div>
          <div className="p-6">
            {teacher.isPlaceholder && (
              <Badge variant="outline" className="mb-2 text-[10px]">
                Name pending confirmation
              </Badge>
            )}
            <h2 className="font-heading text-xl font-semibold">{teacher.name}</h2>
            <p className="mt-1 text-sm font-medium text-brand-emerald">{teacher.title}</p>
            {teacher.experience && (
              <p className="mt-3 text-sm text-muted-foreground">{teacher.experience}</p>
            )}
            {teacher.languages && teacher.languages.length > 0 && (
              <div className="mt-5">
                <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  Languages
                </p>
                <p className="mt-2 text-sm">{teacher.languages.join(", ")}</p>
              </div>
            )}
            <div className="mt-5">
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Specializations
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {teacher.specializations.map((subject) => (
                  <Badge key={subject} variant="secondary">
                    {subject}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="space-y-6">
          <div className="surface p-8">
            <p className="eyebrow">Profile</p>
            <h2 className="mt-2 font-heading text-2xl font-semibold">Professional summary</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{teacher.summary}</p>
          </div>

          {teacher.sections.map((section) => (
            <div key={section.title} className="surface p-8">
              <h2 className="font-heading text-xl font-semibold">{section.title}</h2>
              <ul className="mt-4 space-y-3">
                {section.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7 text-muted-foreground">
                    <span
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-gold"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
