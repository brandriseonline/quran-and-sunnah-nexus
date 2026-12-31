import { getCurrentLocale } from "@/i18n/server";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { TestimonialCard } from "@/components/sections/testimonial-card";
import { getTestimonials } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";

export async function generateMetadata(): Promise<Metadata> {
  return await pageMetadata(
  "Student Reviews",
  "Read student feedback about learning Quran, Arabic and Islamic studies with QSNA.",
  "/testimonials"
);
};

export default async function TestimonialsPage() {
  const locale = await getCurrentLocale();
  const testimonials = await getTestimonials(locale);

  return (
    <>
      <PageHero
        eyebrow="Student feedback"
        title="Student Reviews"
        description="Read feedback from learners studying Quran, Arabic and Islamic Studies with the academy."
      />
      <section className="container-qsna py-14">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </section>
      <PageStructuredData
        path="/testimonials"
        title="Student Reviews"
        description="Read student feedback about learning Quran, Arabic and Islamic studies with QSNA."
        trail={[{ name: "Student Reviews" }]}
      />
    </>
  );
}
