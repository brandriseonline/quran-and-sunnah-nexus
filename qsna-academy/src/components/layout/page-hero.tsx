import Image from "next/image";
import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  children?: ReactNode;
  top?: ReactNode;
  footer?: ReactNode;
  backgroundImage?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  top,
  footer,
  backgroundImage,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-brand-emerald bg-brand-emerald text-white">
      {backgroundImage && (
        <Image
          src={backgroundImage}
          alt=""
          fill
          priority
          aria-hidden="true"
          className="hero-background object-cover object-left-top"
          sizes="100vw"
        />
      )}
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-gradient-to-r from-brand-emerald/95 via-brand-emerald/88 to-brand-emerald/60"
          aria-hidden="true"
        />
      )}
      <div className="geometric-panel absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="container-qsna relative py-16 sm:py-20">
        {top && (
          <div className="hero-reveal mb-10" style={{ animationDelay: "0ms" }}>
            {top}
          </div>
        )}
        {eyebrow && (
          <p
            className="hero-reveal mb-4 text-xs font-semibold tracking-[0.22em] text-white/70 uppercase"
            style={{ animationDelay: "120ms" }}
          >
            {eyebrow}
          </p>
        )}
        <h1
          className="hero-reveal max-w-3xl font-heading text-4xl leading-tight font-semibold sm:text-5xl"
          style={{ animationDelay: "200ms" }}
        >
          {title}
        </h1>
        <p
          className="hero-reveal mt-5 max-w-2xl text-base leading-7 text-white/85 sm:text-lg"
          style={{ animationDelay: "300ms" }}
        >
          {description}
        </p>
        {children && (
          <div className="hero-reveal mt-8 flex flex-wrap gap-3" style={{ animationDelay: "400ms" }}>
            {children}
          </div>
        )}
        {footer && (
          <div className="hero-reveal mt-12" style={{ animationDelay: "500ms" }}>
            {footer}
          </div>
        )}
      </div>
    </section>
  );
}
