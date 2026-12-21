import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  Check,
  ChevronDown,
  ClipboardCheck,
  Eye,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Landmark,
  RefreshCw,
  ShieldCheck,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";
import { cn } from "cn";
import { PageHero } from "@/components/layout/page-hero";
import { CtaSection } from "@/components/sections/cta";
import { PricingPlans } from "@/components/pricing/pricing-plans";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { pageMetadata } from "@/lib/metadata";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata(
  "Pricing",
  "Simple monthly one-to-one Quran and Islamic class plans across the USA, UK, Canada, Australia, Europe and the Gulf."
);

const heroPoints = [
  "3-day complimentary free trial",
  "20%–30% family sibling discounts",
  "100% one-on-one scholar attention",
  "14-day money-back guarantee",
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
    title: "Monthly progress reports",
    description:
      "Receive clear updates on Tajweed milestones, memorization retention and the teacher's next learning targets.",
  },
  {
    icon: RefreshCw,
    title: "Flexible make-up classes",
    description:
      "Missed a session? Classes rescheduled with at least 6 hours' notice are made up at a mutually suitable time.",
  },
];

const sponsorPoints = [
  "Covers tutor time, learning materials and class resources",
  "Monthly progress updates and recitation recordings",
  "Support one student or several; pause or stop anytime",
];

const paymentMethods = [
  {
    icon: Landmark,
    title: "Direct bank transfer",
    description:
      "Monthly tuition can be paid by direct bank transfer. Available for students in the UK, USA, Canada, Australia, Europe, the Gulf and other regions where transfer is supported.",
  },
  {
    icon: Wallet,
    title: "International remittance",
    description:
      "International transfer services such as Wise, Remitly or Western Union can be used where bank transfer is not convenient.",
  },
  {
    icon: Banknote,
    title: "Payment details after trial",
    description:
      "After your 3-day free trial and plan selection, the academy will share the verified payment details and instructions for your country on WhatsApp.",
  },
];

const pricingFaqs = [
  {
    question: "Is the trial really free?",
    answer:
      "Yes. The 3-day trial is complimentary and carries no obligation. It gives you time to meet the teacher, discuss your level and see whether the academy is the right fit.",
  },
  {
    question: "Are there any registration or admission fees?",
    answer:
      "No. The monthly plan is the only required fee. There are no registration charges, no long-term contracts and no hidden add-ons.",
  },
  {
    question: "How do family and sibling discounts work?",
    answer:
      "Families enrolling more than one learner receive 20% off the second student and up to 30% off the third and subsequent students across the weekly packages. Contact the academy on WhatsApp for an exact quote.",
  },
  {
    question: "Can we change or pause our plan?",
    answer:
      "Yes. Plans are month-to-month and can be adjusted as your schedule changes. Advanced notice is required for timetable changes and make-up classes.",
  },
  {
    question: "How do I pay the tuition fee?",
    answer:
      "Tuition is paid monthly by direct bank transfer or international remittance (such as Wise, Remitly or Western Union). After your 3-day free trial and plan selection, the academy will share verified payment details and country-specific instructions on WhatsApp.",
  },
  {
    question: "What does the money-back guarantee cover?",
    answer:
      "If the classes are not the right fit within the first 14 days, contact the academy to discuss a refund under the guarantee. Any scheduled make-up or trial sessions are handled separately.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Transparent pricing"
        title="Simple, honest monthly plans"
        description="One-to-one Quran and Islamic classes with qualified teachers. No registration fees. No long-term contracts. Every plan begins with a complimentary 3-day trial and a 14-day money-back guarantee."
        footer={
          <div className="flex flex-wrap gap-2.5">
            {heroPoints.map((point) => (
              <span
                key={point}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85"
              >
                <Check className="size-3.5 text-brand-gold" aria-hidden="true" />
                {point}
              </span>
            ))}
          </div>
        }
      >
        <Link
          href="/free-trial"
          className={cn(
            buttonVariants({ size: "lg" }),
            "bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90"
          )}
        >
          Book a free trial <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <a
          href="#plans"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "border-white/40 bg-white/5 text-white hover:bg-white/10 hover:text-white"
          )}
        >
          View plans
        </a>
      </PageHero>

      <section id="plans" className="container-qsna py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center" data-reveal="up">
          <p className="eyebrow">Choose your region</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Pricing by region
          </h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
            Select your country to view monthly tuition in your local currency. Every
            plan begins with a complimentary 3-day free trial with a qualified teacher.
          </p>
        </div>

        <div
          className="mt-9 flex flex-col gap-5 rounded-2xl border border-brand-emerald/20 bg-brand-emerald/5 p-6 md:flex-row md:items-center md:justify-between sm:p-7"
          data-reveal="up"
        >
          <div className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-emerald/10 text-brand-emerald">
              <Users className="size-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Family and sibling savings
              </h3>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
                Enrolling two or more learners? Receive 20% off the second student and
                up to 30% off the third and subsequent students across all weekly
                packages.
              </p>
            </div>
          </div>
          <a
            href={whatsappUrl(
              "Assalam-o-Alaikum! I would like a family discount quote for Quran classes at Quran & Sunnah Nexus Academy."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "shrink-0")}
          >
            <WhatsAppIcon className="size-4" aria-hidden="true" />
            Request family quote
          </a>
        </div>

        <div className="mt-10" data-reveal="up">
          <PricingPlans />
        </div>
      </section>

      <section className="border-y border-border bg-card/40 py-16 sm:py-20">
        <div className="container-qsna">
          <div className="mx-auto max-w-3xl text-center" data-reveal="up">
            <p className="eyebrow">Every plan</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              What every single plan includes
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
              A calm, structured learning experience with the same care and
              accountability at every level.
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
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-qsna py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center" data-reveal="up">
          <p className="eyebrow">Tuition payment</p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Simple, secure payment after your trial
          </h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
            No payment is required for the 3-day free trial. After you choose a plan,
            the academy shares verified payment details for your country.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {paymentMethods.map(({ icon: Icon, title, description }) => (
            <div key={title} className="surface h-full p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-emerald/10 text-brand-emerald">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-brand-gold/20 bg-brand-gold/5 p-5 text-sm leading-6 text-muted-foreground" data-reveal="up">
          <p>
            <span className="font-semibold text-foreground">Accepted methods:</span>{" "}
            Direct bank transfer (UK, USA, Canada, Australia, Europe &amp; Gulf) and
            international remittance (Wise, Remitly, Western Union). Contact the
            academy on WhatsApp for verified transfer details.
          </p>
        </div>
      </section>

      <section className="container-qsna py-16 sm:py-20">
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
                Help a learner who cannot afford classes to receive consistent,
                one-to-one Quran instruction. Sponsorship enquiries are handled directly
                with the academy so current student needs and allocations can be
                confirmed.
              </p>
              <ul className="mt-6 space-y-3 text-sm leading-6 text-white/85">
                {sponsorPoints.map((point) => (
                  <li key={point} className="flex gap-3">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-gold" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/5 p-6 text-center">
              <p className="text-xs font-semibold tracking-[0.16em] text-white/60 uppercase">
                Suggested sponsorship
              </p>
              <p className="mt-3 font-heading text-4xl font-semibold text-white">
                $35
                <span className="text-base font-normal text-white/60">/month</span>
              </p>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Local-currency options and current student cases can be confirmed on
                WhatsApp.
              </p>
              <a
                href={whatsappUrl(
                  "Assalam-o-Alaikum! I would like to sponsor a student's Quran education through Quran & Sunnah Nexus Academy. Please share the current cases and next steps."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mt-6 w-full bg-brand-gold text-brand-charcoal hover:bg-brand-gold/90"
                )}
              >
                <WhatsAppIcon className="size-4" aria-hidden="true" />
                Sponsor on WhatsApp
              </a>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-white/55">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Cancel or pause anytime
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-qsna pb-16 sm:pb-20">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div data-reveal="left">
            <p className="eyebrow">Pricing questions</p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Clear answers before you start
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
              Still comparing options? The academy can confirm timings,
              availability and family pricing before you book.
            </p>
            <a
              href={whatsappUrl(
                "Assalam-o-Alaikum! I have a question about the monthly plans and pricing at Quran & Sunnah Nexus Academy."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "lg" }), "mt-6")}
            >
              <WhatsAppIcon className="size-4" aria-hidden="true" />
              Ask about pricing
            </a>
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
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title="Start with a 3-day free trial"
        description="Meet a qualified teacher, discuss your goals and experience one-to-one classes before choosing a monthly plan."
      />
    </>
  );
}
