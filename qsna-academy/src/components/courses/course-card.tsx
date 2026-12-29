"use client";

import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/i18n/client";
import type { Course } from "@/types";

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  const { t } = useI18n();

  return (
    <article className="surface flex h-full flex-col p-6">
      {course.featured && (
        <div className="mb-3">
          <Badge>{t("Featured")}</Badge>
        </div>
      )}
      <h3 className="font-heading text-lg font-semibold leading-snug text-foreground">
        {course.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {course.summary ? course.summary : t("Course details will be shared soon.")}
      </p>
      <Link
        href={`/courses/${course.slug}`}
        className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-brand-emerald hover:underline"
      >
        {t("View course details")} <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
      </Link>
    </article>
  );
}
