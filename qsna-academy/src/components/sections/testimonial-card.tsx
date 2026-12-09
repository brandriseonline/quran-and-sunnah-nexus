import { Quote } from "lucide-react";
import type { Testimonial } from "@/types";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="surface flex h-full flex-col p-6">
      <Quote className="size-6 text-brand-gold" aria-hidden="true" />
      <blockquote className="mt-4 text-sm leading-7">“{testimonial.quote}”</blockquote>
      <figcaption className="mt-auto pt-6">
        <p className="text-sm font-semibold">{testimonial.name}</p>
        <p className="text-xs text-muted-foreground">
          {testimonial.course} · {testimonial.context}
        </p>
      </figcaption>
    </figure>
  );
}
