import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { TeacherCard } from "@/components/teachers/teacher-card";
import { CtaSection } from "@/components/sections/cta";
import { getTeachers } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Faculty & Teachers",
  "Meet the QSNA teaching faculty: qualified Quran, Tajweed, Arabic and Islamic Studies teachers."
);

export default async function TeachersPage() {
  const teachers = await getTeachers();

  return (
    <>
      <PageHero
        eyebrow="Faculty"
        title="Meet our teachers"
        description="Qualified teachers for Quran, Tajweed, Arabic and Islamic Studies. Each profile is based on information supplied by the academy."
      />
      <section className="container-qsna py-14">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {teachers.map((teacher) => (
            <TeacherCard key={teacher.slug} teacher={teacher} />
          ))}
        </div>
      </section>
      <CtaSection
        title="Want to learn with our teachers?"
        description="Book a free trial and the academy can guide you to a suitable starting point."
      />
    </>
  );
}
