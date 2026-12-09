"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { CourseCard } from "@/components/courses/course-card";
import type { Category, Course } from "@/types";

type CourseBrowserProps = {
  courses: Course[];
  categories: Category[];
};

type SortOption = "featured" | "title";

const controlClass =
  "h-10 w-full rounded-lg border border-input bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground";

export function CourseBrowser({ courses, categories }: CourseBrowserProps) {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("all");
  const [sort, setSort] = useState<SortOption>("featured");

  const visibleCourses = useMemo(() => {
    const term = query.trim().toLowerCase();
    const result = courses.filter((course) => {
      const matchesTerm =
        !term ||
        course.title.toLowerCase().includes(term) ||
        (course.titleUrdu ?? "").includes(term) ||
        (course.summary ?? "").toLowerCase().includes(term);
      const matchesCategory = categoryId === "all" || course.categoryId === categoryId;
      return matchesTerm && matchesCategory;
    });

    return result.sort((a, b) => {
      if (sort === "featured") {
        const featuredDifference = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
        if (featuredDifference !== 0) return featuredDifference;
      }
      return a.title.localeCompare(b.title);
    });
  }, [courses, query, categoryId, sort]);

  return (
    <div>
      <div className="surface mb-8 grid gap-4 p-5 md:grid-cols-[2fr_1fr_1fr]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <label className="sr-only" htmlFor="course-search">
            Search courses
          </label>
          <input
            id="course-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by course name"
            className={`${controlClass} pl-9`}
          />
        </div>

        <div>
          <label className="sr-only" htmlFor="course-category">
            Filter by category
          </label>
          <select
            id="course-category"
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
            className={controlClass}
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="sr-only" htmlFor="course-sort">
            Sort courses
          </label>
          <select
            id="course-sort"
            value={sort}
            onChange={(event) => setSort(event.target.value as SortOption)}
            className={controlClass}
          >
            <option value="featured">Featured first</option>
            <option value="title">Title (A–Z)</option>
          </select>
        </div>
      </div>

      <p className="mb-4 text-sm text-muted-foreground" role="status" aria-live="polite">
        Showing {visibleCourses.length} of {courses.length} courses
      </p>

      {visibleCourses.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCourses.map((course) => (
            <CourseCard
              key={course.slug}
              course={course}
              
            />
          ))}
        </div>
      ) : (
        <div className="surface p-8 text-center">
          <p className="font-medium">No courses match these filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategoryId("all");
            }}
            className="mt-3 text-sm font-semibold text-brand-emerald hover:underline"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
