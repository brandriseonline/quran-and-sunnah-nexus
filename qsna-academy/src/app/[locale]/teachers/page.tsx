import type { Metadata } from "next";
import Image from "next/image";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { BookOpenCheck, GraduationCap, HeartHandshake, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { CtaSection } from "@/components/sections/cta";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";

export async function generateMetadata(): Promise<Metadata> {
  return await pageMetadata(
  "Our Faculty",
  "Learn about the qualified teaching faculty at Quran & Sunnah Nexus Academy.",
  "/teachers"
);
};

const highlights = [
  {
    icon: GraduationCap,
    title: "Qualified scholarship",
    text: "Instruction is guided by qualified scholars and experienced Islamic educators.",
  },
  {
    icon: BookOpenCheck,
    title: "Authentic subjects",
    text: "Teaching covers Quran, Tajweed, Qira'at, Hifz, Tafsir, Hadith, Fiqh, Aqeedah, and related disciplines.",
  },
  {
    icon: HeartHandshake,
    title: "Student care",
    text: "Lessons are delivered with patience, clarity, and attention to each learner's needs.",
  },
  {
    icon: ShieldCheck,
    title: "Professional boundaries",
    text: "Students communicate through official academy channels for a respectful and organized learning experience.",
  },
];

export default function FacultyPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Faculty"
        title="Our Esteemed and Qualified Faculty"
        description="A collective academic team dedicated to authentic Islamic learning, sound guidance, and personal student care."
      >
        <Link href="/free-trial" className={buttonVariants({ size: "lg" })}>
          Book a free trial
        </Link>
        <Link href="/contact" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Contact the academy
        </Link>
      </PageHero>

      <section className="container-qsna py-14 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="surface overflow-hidden border-brand-emerald/15">
            <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="bg-brand-emerald p-8 text-white sm:p-10">
                <p className="text-xs font-semibold tracking-[0.2em] text-brand-gold-light uppercase">Faculty commitment</p>
                <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
                  Knowledge rooted in revelation, guided with wisdom.
                </h2>
                <p className="mt-5 text-sm leading-7 text-white/80 sm:text-base">
                  Our faculty serves learners through a calm, structured, and trustworthy teaching
                  approach that supports both understanding and practice.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {highlights.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="rounded-2xl border border-white/12 bg-white/5 p-4">
                        <Icon className="size-5 text-brand-gold-light" aria-hidden="true" />
                        <h3 className="mt-3 font-heading text-base font-semibold text-white">{item.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-white/75">{item.text}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="relative overflow-hidden bg-card p-8 sm:p-10">
                <Image
                  src="/image jamia.jpeg"
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover object-center opacity-50"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-card/55 via-card/15 to-card/10"
                  aria-hidden="true"
                />
                <div className="relative z-10">
                <p className="eyebrow">Our Esteemed and Qualified Faculty</p>
                <div className="mt-5 space-y-5 text-sm leading-7 text-muted-foreground sm:text-base">
                  <p>
                    At Quran &amp; Sunnah Nexus Academy, we are committed to providing authentic Islamic
                    education under the guidance of highly qualified scholars, distinguished Islamic
                    educators, and qualified Muftis. Our academic teaching team includes scholars with
                    educational backgrounds from respected Islamic institutions, including Jamia Darul
                    Uloom Karachi, bringing strong scholarly foundations, in-depth knowledge of Islamic
                    sciences, and valuable teaching experience.
                  </p>
                  <p>
                    Our faculty is dedicated to delivering authentic and comprehensive instruction in the
                    Holy Quran, Tajweed, Qira&apos;at, Hifz, Tafsir, Hadith, Islamic Jurisprudence (Fiqh),
                    Aqeedah, and other essential Islamic disciplines. Their teaching approach goes beyond
                    the transmission of knowledge, emphasizing a deeper understanding of Islam, sound
                    religious learning, intellectual development, moral character, and the practical
                    application of Islamic values.
                  </p>
                  <p>
                    At QSNA, our priority is to ensure that every student receives reliable scholarly
                    guidance, quality instruction, and individual attention. We strive to create a
                    supportive learning environment where students can understand, learn, and apply the
                    teachings of the Quran and Sunnah in their daily lives, building a strong foundation
                    of Islamic knowledge and practice.
                  </p>
                </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        title="Learn with our qualified faculty"
        description="Book a free trial and the academy will guide you to a suitable starting point through official communication channels."
      />
      <PageStructuredData
        path="/teachers"
        title="Our Faculty"
        description="Learn about the qualified teaching faculty at Quran & Sunnah Nexus Academy."
        trail={[{ name: "Our Faculty" }]}
      />
    </>
  );
}
