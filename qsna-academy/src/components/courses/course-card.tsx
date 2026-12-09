import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Course } from "@/types";

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="surface flex h-full flex-col p-6">
      {course.featured && (
        <div className="mb-3">
          <Badge>Featured</Badge>
        </div>
      )}
      <h3 className="font-heading text-lg font-semibold leading-snug text-foreground">
        {course.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {course.summary ?? "Course details will be shared soon."}
      </p>
      <Link
        href={`/courses/${course.slug}`}
        className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-brand-emerald hover:underline"
      >
        View course details <ArrowUpRight className="size-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
