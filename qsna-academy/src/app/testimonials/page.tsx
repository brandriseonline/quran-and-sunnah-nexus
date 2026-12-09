import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { TestimonialCard } from "@/components/sections/testimonial-card";
import { getTestimonials } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Student Reviews",
  "Read student feedback about learning Quran, Arabic and Islamic studies with QSNA."
);

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();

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
    </>
  );
}
