import type { Metadata } from "next";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import {
  ArrowRight,
  BookOpenCheck,
  CalendarClock,
  Check,
  ChevronDown,
  CircleDollarSign,
  ClipboardCheck,
  Eye,
  Globe2,
  GraduationCap,
  HeartHandshake,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { cn } from "cn";
import { PageHero } from "@/components/layout/page-hero";
import { CtaSection } from "@/components/sections/cta";
import { PricingPlans } from "@/components/pricing/pricing-plans";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { faqPageSchema } from "@/lib/structured-data";
import { whatsappUrl } from "@/lib/whatsapp";

export async function generateMetadata(): Promise<Metadata> {
  return await pageMetadata(
  "Pricing",
  "Flexible, consultation-based Quran and Islamic class pricing tailored to each student's learning needs.",
  "/pricing"
);
};

const heroPoints = [
  "3-day complimentary free trial",
  "Fees discussed after consultation",
  "100% one-on-one scholar attention",
  "Flexible learning options",
];

const inclusions = [
  {
    icon: UserCheck,
    title: "One-to-one attention",
    description:
      "No crowded group calls. Each session is dedicated to your recitation, understanding and questions.",
  },
  {
    icon: GraduationCap,
    title: "Qualified faculty",
    description:
      "Learn with qualified Huffaz, Alim/Alimah graduates and Tajweed specialists through the academy's guided teaching team.",
  },
  {
    icon: Eye,
    title: "Parents welcome",
    description:
      "Parents and guardians may sit beside their child and observe any live class for complete peace of mind.",
  },
  {
    icon: Globe2,
    title: "Global scheduling",
    description:
      "Morning, afternoon or evening slots are arranged around your local time zone, wherever you live.",
  },
  {
    icon: ClipboardCheck,
    title: "Progress updates",
    description:
      "Receive clear feedback on learning milestones, recitation progress, and the teacher's next targets.",
  },
  {
    icon: RefreshCw,
    title: "Flexible make-up classes",
    description:
      "Missed a session? Classes rescheduled with at least 6 hours' notice are made up at a mutually suitable time.",
  },
];

const pricingHighlights = [
  {
    icon: CircleDollarSign,
    title: "Personalized Pricing",
    description: "Fees are discussed according to individual learning requirements.",
  },
  {
    icon: BookOpenCheck,
    title: "Flexible Learning Options",
    description: "Pricing may vary depending on the selected course and class format.",
  },
  {
    icon: MessageCircle,
    title: "Individual Consultation",
    description:
      "Students can contact the academy to discuss their learning preferences and suitable fees.",
  },
  {
    icon: ShieldCheck,
    title: "No Fixed Packages",
    description: "All fees are discussed and mutually agreed upon before enrollment.",
  },
];

const consultationSteps = [
  {
    icon: CalendarClock,
    title: "Share your learning needs",
    description:
      "Tell us the course, preferred schedule, class format, and learning goals for the student.",
  },
  {
    icon: Users,
    title: "Receive a suitable plan",
    description:
      "The academy recommends a learning plan based on level, pace, and the support needed.",
  },
  {
    icon: CircleDollarSign,
    title: "Agree on fees together",
    description:
      "Fees are discussed clearly and mutually agreed upon before enrollment. No fixed public packages.",
  },
];

const pricingFaqs = [
  {
    question: "Do you show fixed course prices on the website?",
    answer:
      "No. QSNA discusses fees individually with each student or family. Pricing is mutually agreed upon after understanding the course, class format, schedule, and learning goals.",
  },
  {
    question: "Is the trial really free?",
    answer:
      "Yes. The 3-day trial is complimentary and carries no obligation. It gives you time to meet the teacher, discuss your level, and understand a suitable learning plan.",
  },
  {
    question: "How is pricing decided?",
    answer:
      "Pricing depends on factors such as the selected course, class format, schedule, student level, and learning needs. The academy will discuss suitable options with you directly.",
  },
  {
    question: "Are there any registration or admission fees?",
    answer:
      "Any fee details are discussed clearly before enrollment. There are no fixed public packages displayed on the website, and the academy confirms the agreed arrangement directly with you.",
  },
  {
    question: "How do family and sibling enrollments work?",
    answer:
      "Families enrolling more than one learner can discuss a suitable family arrangement with the academy. The final fee is agreed after understanding the students' schedules and learning needs.",
  },
  {
    question: "How do I discuss pricing?",
    answer:
      "Use the contact form or WhatsApp to share your course interest, preferred schedule, and learning goals. The academy will guide you to a suitable plan and discuss fees with you.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Flexible pricing"
        title="Flexible Pricing — Tailored to Your Learning Needs"
        description="Our pricing is designed to accommodate each student's individual learning requirements. Course fees are discussed and mutually agreed upon based on the selected course, class format, learning goals, and schedule."
        footer={
          <div className="flex flex-wrap gap-2.5">
            {heroPoints.map((point) => (
              <span
                key={point}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85"
              >
                <Check className="size-3.5 text-brand-gold-light" aria-hidden="true" />
                {point}
              </span>
            ))}
          </div>
        }
      >
        <Link
          href="/contact"
          className={cn(
            buttonVariants({ size: "lg" }),
            "bg-brand-gold text-brand-ivory hover:bg-brand-gold/90"
          )}
        >
          Discuss Your Pricing <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <a
          href={whatsappUrl(
            "Assalam-o-Alaikum! I would like to discuss a suitable learning plan and pricing at Quran & Sunnah Nexus Academy."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "border-white/40 bg-white/5 text-white hover:bg-white/10 hover:text-white"
          )}
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          WhatsApp the Academy
        </a>
      </PageHero>

      <section id="plans" className="container-qsna py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center" data-reveal="up">
          <p className="eyebrow">Personalized plans</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            A pricing approach built around the student
          </h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
            Contact our academy to discuss a suitable learning plan and pricing. We keep the
            process simple, respectful, and tailored to each learner.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4" data-reveal="up">
          {pricingHighlights.map(({ icon: Icon, title, description }) => (
            <div key={title} className="surface h-full p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-emerald/10 text-brand-emerald">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>

        <div
          className="mt-10 flex flex-col gap-5 rounded-2xl border border-brand-gold/20 bg-[linear-gradient(135deg,rgba(23,76,58,0.05),rgba(201,162,74,0.10))] p-6 md:flex-row md:items-center md:justify-between sm:p-7"
          data-reveal="up"
        >
          <div className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-brand-gold/30 bg-white/70 text-brand-emerald">
              <span className="font-heading text-2xl font-semibold leading-none" aria-hidden="true">$</span>
            </span>
            <div>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Discuss fees with clarity and care
              </h3>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
                The <span className="font-semibold text-brand-emerald">$</span> symbol is shown as a pricing guide only. Final fees are shared privately after consultation and agreed mutually before enrollment.
              </p>
            </div>
          </div>
          <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "shrink-0")}>
            Discuss Your Pricing
          </Link>
        </div>

        <div className="mt-10" data-reveal="up">
          <PricingPlans />
        </div>
      </section>

      <section className="border-y border-border bg-card/40 py-16 sm:py-20">
        <div className="container-qsna">
          <div className="mx-auto max-w-3xl text-center" data-reveal="up">
            <p className="eyebrow">How it works</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Simple consultation, clear agreement
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
              We keep pricing respectful and transparent by discussing the right plan before confirming fees.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {consultationSteps.map(({ icon: Icon, title, description }, index) => (
              <div key={title} className="surface h-full p-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-brand-emerald/10 text-brand-emerald">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-heading text-sm font-semibold text-brand-gold">0{index + 1}</span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-qsna py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center" data-reveal="up">
          <p className="eyebrow">Every plan</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            What every learning plan includes
          </h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
            A calm, structured learning experience with the same care and accountability at every level.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {inclusions.map(({ icon: Icon, title, description }) => (
            <div key={title} className="surface h-full p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-emerald/10 text-brand-emerald">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-qsna py-4 sm:py-6">
        <div className="relative overflow-hidden rounded-3xl border border-brand-gold/30 bg-brand-emerald p-7 text-white shadow-[0_30px_80px_-50px_rgba(23,76,58,0.85)] sm:p-10 lg:p-12">
          <div className="geometric-panel absolute inset-0 opacity-25" aria-hidden="true" />
          <div className="relative grid gap-10 lg:grid-cols-[1.5fr_0.8fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-gold/50 bg-brand-gold/15 px-3 py-1 text-xs font-bold tracking-[0.12em] text-brand-ivory uppercase">
                <HeartHandshake className="size-4" aria-hidden="true" />
                Sadaqah Jariyah
              </span>
              <h2 className="mt-5 max-w-2xl font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Sponsor a student&apos;s Quran education
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                Help a learner who cannot afford classes receive consistent, one-to-one Quran instruction.
                Sponsorship arrangements are discussed directly with the academy so current student needs can be confirmed with care.
              </p>
              <ul className="mt-6 space-y-3 text-sm leading-6 text-white/85">
                {["Supports tutor time and learning resources", "Progress updates can be shared where appropriate", "Support one student or discuss another arrangement"].map((point) => (
                  <li key={point} className="flex gap-3">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-gold-light" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/5 p-6 text-center">
              <p className="text-xs font-semibold tracking-[0.16em] text-white/75 uppercase">
                Sponsorship support
              </p>
              <div className="mx-auto mt-4 flex size-16 items-center justify-center rounded-full border border-brand-gold-light/30 bg-brand-gold-light/10 text-brand-gold-light">
                <span className="font-heading text-3xl font-semibold" aria-hidden="true">$</span>
              </div>
              <p className="mt-4 text-sm leading-6 text-white/75">
                Discuss a sponsorship amount and suitable arrangement directly with the academy.
              </p>
              <a
                href={whatsappUrl(
                  "Assalam-o-Alaikum! I would like to sponsor a student's Quran education through Quran & Sunnah Nexus Academy. Please share the current needs and suitable options."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mt-6 w-full bg-brand-gold-light text-brand-charcoal hover:bg-brand-gold-light/90"
                )}
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Discuss Sponsorship
              </a>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-white/75">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Details confirmed directly by the academy
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-qsna pb-16 pt-10 sm:pb-20">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div data-reveal="left">
            <p className="eyebrow">Pricing questions</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Clear answers before you start
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
              Still comparing options? The academy can confirm timings, availability, and a suitable learning plan before you commit.
            </p>
            <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "mt-6")}>
              Discuss Your Pricing
            </Link>
          </div>

          <div className="space-y-3" data-reveal="right">
            {pricingFaqs.map((faq) => (
              <details
                key={faq.question}
                className="surface group p-5 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                  {faq.question}
                  <ChevronDown
                    className="size-4 shrink-0 text-brand-emerald transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Start with a 3-day free trial"
        description="Meet a qualified teacher, discuss your goals, and choose a suitable learning plan with fees agreed after consultation."
      />
      <PageStructuredData
        path="/pricing"
        title="Pricing"
        description="Flexible, consultation-based Quran and Islamic class pricing tailored to each student's learning needs."
        trail={[{ name: "Pricing" }]}
        extras={[faqPageSchema(pricingFaqs)].filter(
          (schema): schema is Record<string, unknown> => Boolean(schema)
        )}
      />
    </>
  );
}
