import { getCurrentLocale } from "@/i18n/server";
import type { Metadata } from "next";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { CtaSection } from "@/components/sections/cta";
import { buttonVariants } from "@/components/ui/button";
import { getCategories } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";

export async function generateMetadata(): Promise<Metadata> {
  return await pageMetadata(
  "About",
  "metadata.aboutDescription",
  "/about"
);
};

const values = [
  {
    icon: ShieldCheck,
    title: "Authenticity",
    text: "Teaching is rooted in the Quran, Sunnah and recognised classical scholarship, with careful attention to sources.",
  },
  {
    icon: BookOpen,
    title: "Academic rigour",
    text: "Courses follow a clear sequence, defined outcomes and classical texts rather than scattered information.",
  },
  {
    icon: HeartHandshake,
    title: "Compassion",
    text: "Lessons respect each learner's age, background, pace and personal circumstances.",
  },
  {
    icon: Globe2,
    title: "Global access",
    text: "Live online teaching makes serious study possible for students across different countries and time zones.",
  },
];

const promises = [
  "Live one-to-one lessons with a qualified teacher",
  "Structured courses with clear learning outcomes",
  "Classical texts explained in accessible English and Urdu",
  "A respectful learning environment for every background",
];

const approach = [
  {
    icon: Compass,
    title: "Choose the right starting point",
    text: "We help learners identify the course or pathway that matches their current level and goals.",
  },
  {
    icon: GraduationCap,
    title: "Study with a qualified teacher",
    text: "Every lesson is live and personal, so questions are answered and mistakes are corrected directly.",
  },
  {
    icon: Layers,
    title: "Progress step by step",
    text: "Students move through a planned curriculum with regular practice, feedback and revision.",
  },
];

export default async function AboutPage() {
  const locale = await getCurrentLocale();
  const categories = await getCategories(locale);

  return (
    <>
      <PageHero
        eyebrow="Our academy"
        title="About Quran & Sunnah Nexus Academy"
        description="A global online academy bringing authentic Quranic and Islamic learning to students through qualified teachers, classical scholarship and personal one-to-one teaching."
      >
        <Link href="/courses" className={buttonVariants({ size: "lg" })}>
          Explore the catalogue <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <Link href="/free-trial" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Book a free trial
        </Link>
      </PageHero>

      <section className="container-qsna py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="Serious Islamic learning, made personal and accessible"
            />
            <div className="space-y-5 text-sm leading-7 text-muted-foreground sm:text-base">
              <p>
                Quran &amp; Sunnah Nexus Academy was built for learners who want more than
                disconnected videos or rushed lessons. Our aim is to make authentic Islamic study
                clear, structured and available without losing the depth of traditional scholarship.
              </p>
              <p>
                Many students want to study the Quran, Arabic, Hadith, Fiqh or Aqeedah properly but
                cannot commit to a full-time residential institute. Our online one-to-one model
                brings qualified teachers, classical texts and a steady learning plan to students at
                home.
              </p>
              <p>
                We teach with patience and clarity. A beginner should be able to start with
                confidence, while a more advanced learner should find a path that stretches them
                further.
              </p>
            </div>
          </div>

          <div className="surface overflow-hidden p-7 sm:p-8">
            <div className="flex items-center gap-3">
              <Users className="size-5 text-brand-emerald" aria-hidden="true" />
              <h2 className="font-heading text-xl font-semibold">What learners can expect</h2>
            </div>
            <ul className="mt-5 space-y-4">
              {promises.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-emerald" aria-hidden="true" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl bg-brand-emerald/8 p-4">
              <p className="font-arabic text-right text-2xl leading-loose text-brand-emerald" dir="rtl" lang="ar">
                خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ
              </p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                &ldquo;The best of you are those who learn the Quran and teach it.&rdquo;
              </p>
              <p className="mt-1 text-[11px] font-medium tracking-wide text-brand-gold">Sahih al-Bukhari</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/60 py-16">
        <div className="container-qsna grid gap-6 lg:grid-cols-2">
          <article className="surface p-7 sm:p-8">
            <p className="eyebrow">Mission</p>
            <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight">Our mission</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
              To make authentic Quranic and Islamic knowledge clear, structured and accessible,
              through qualified teaching, personal attention and a sincere commitment to the learner.
            </p>
          </article>
          <article className="surface p-7 sm:p-8">
            <p className="eyebrow">Vision</p>
            <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight">Our vision</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
              A global community of learners who are grounded in the Quran and Sunnah, able to read,
              understand and practise their faith with confidence and good character.
            </p>
          </article>
        </div>
      </section>

      <section className="container-qsna py-16">
        <SectionHeading
          eyebrow="Our pillars"
          title="Values that guide our teaching"
          description="These principles shape how courses are designed, how teachers teach and how students are supported."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <article key={value.title} className="surface p-6">
                <Icon className="size-6 text-brand-emerald" aria-hidden="true" />
                <h3 className="mt-4 font-heading text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{value.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-card/60 py-16">
        <div className="container-qsna">
          <SectionHeading
            eyebrow="How we teach"
            title="A clear path from enquiry to progress"
            description="Our approach keeps the learner at the centre while maintaining academic structure."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {approach.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="surface p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="size-6 text-brand-emerald" aria-hidden="true" />
                    <span className="text-xs font-semibold tracking-[0.2em] text-brand-gold">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-qsna py-16">
        <div className="grid gap-8 rounded-3xl border border-brand-emerald/12 bg-white/70 p-8 shadow-sm lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <SectionHeading
              eyebrow="Our faculty"
              title="Our Esteemed and Qualified Faculty"
              description="A collective teaching team dedicated to authentic instruction, patient guidance, and a supportive online learning environment."
            />
          </div>
          <div className="lg:pb-8">
            <p className="text-sm leading-7 text-muted-foreground sm:text-base">
              QSNA presents its faculty collectively to maintain a professional learning
              environment and keep student communication through official academy channels.
            </p>
            <Link
              href="/teachers"
              className={buttonVariants({ size: "lg", className: "mt-6 bg-brand-emerald text-white hover:bg-brand-emerald/90" })}
            >
              Explore Our Faculty <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card/60 py-16">
        <div className="container-qsna">
          <SectionHeading
            eyebrow="Learning areas"
            title="A curriculum with depth and direction"
            description="Study Quran and its sciences, Hadith, Fiqh, Aqeedah and Arabic through a structured catalogue."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/courses/category/${category.slug}`}
                className="surface group flex items-start justify-between gap-4 p-5"
              >
                <div>
                  <h3 className="font-heading text-base font-semibold">{category.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                    {category.description}
                  </p>
                </div>
                <ArrowRight
                  className="mt-1 size-4 shrink-0 text-brand-emerald transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Start with a conversation"
        description="Tell us what you would like to learn and we will help you choose a suitable course, teacher and starting point."
      />
      <PageStructuredData
        path="/about"
        title="About"
        description="metadata.aboutDescription"
        trail={[{ name: "About" }]}
      />
    </>
  );
}
