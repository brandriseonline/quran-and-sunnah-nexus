import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Teacher } from "@/types";

type TeacherCardProps = {
  teacher: Teacher;
  compact?: boolean;
};

export function TeacherCard({ teacher, compact = false }: TeacherCardProps) {
  return (
    <Link
      href={`/teachers/${teacher.slug}`}
      className={cn(
        "surface group flex h-full flex-col overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald focus-visible:ring-offset-2"
      )}
      aria-label={`View ${teacher.name}'s profile`}
    >
      <div className={cn("relative w-full bg-brand-emerald/10", compact ? "aspect-[4/4.25]" : "aspect-square")}>
        <Image
          src={teacher.image}
          alt={teacher.imageAlt}
          fill
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          sizes={
            compact
              ? "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          }
        />
      </div>
      <div className={cn("flex min-w-0 flex-1 flex-col", compact ? "p-4" : "p-5")}>
        {teacher.isPlaceholder && !compact && (
          <Badge variant="outline" className="mb-2 w-fit text-[10px]">
            Name pending confirmation
          </Badge>
        )}
        <h3 className={cn("font-heading font-semibold", compact ? "text-[15px] leading-6" : "text-base")}>
          {teacher.name}
        </h3>
        <p
          className={cn(
            "mt-1 line-clamp-2 font-medium text-brand-emerald",
            compact ? "text-xs leading-5" : "text-xs"
          )}
        >
          {teacher.title}
        </p>
        <span
          className={cn(
            "mt-auto inline-flex items-center gap-1 pt-4 font-semibold text-brand-emerald",
            compact ? "text-[13px]" : "text-sm"
          )}
        >
          View profile
          <ArrowUpRight
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
