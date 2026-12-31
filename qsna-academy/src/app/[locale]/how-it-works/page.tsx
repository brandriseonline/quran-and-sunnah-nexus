import type { Metadata } from "next";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { MousePointerClick, MessageSquareText, ClipboardCheck, Compass, Sparkles } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/layout/section-heading";
import { CtaSection } from "@/components/sections/cta";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";

export async function generateMetadata(): Promise<Metadata> {
  return await pageMetadata(
  "How it works",
  "The public-facing QSNA learner journey in clear steps.",
  "/how-it-works"
);
};

const steps = [
  {
    icon: MousePointerClick,
    title: "Explore the catalogue",
    text: "Search, filter and open course details to see level, format and learning outcomes.",
  },
  {
    icon: Compass,
    title: "Consider a learning path",
    text: "Compare proposed paths to see how courses could connect over a longer period.",
  },
  {
    icon: MessageSquareText,
    title: "Ask a question",
    text: "Use the WhatsApp link or demo contact form to ask about the right starting point.",
  },
  {
    icon: ClipboardCheck,
    title: "Open the trial request form",
    text: "Fill in your details and the form prepares a WhatsApp message for the academy.",
  },
  {
    icon: Sparkles,
    title: "Review and decide",
    text: "A later stage will add confirmed schedules and real enrolment after client approval.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="Learner journey"
        title="How it works"
        description="A transparent view of the public journey represented in this Stage 1 build."
      >
        <Link href="/free-trial" className={buttonVariants({ size: "lg" })}>
          Open the demo trial form
        </Link>
      </PageHero>

      <section className="container-qsna py-16">
        <SectionHeading
          eyebrow="Five clear steps"
          title="From first look to an informed question"
          description="No account or payment is required to send a trial enquiry."
        />
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="surface p-6">
                <div className="flex items-center justify-between">
                  <Icon className="size-6 text-brand-emerald" aria-hidden="true" />
                  <span className="text-sm font-semibold text-brand-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="mt-4 font-heading text-lg font-semibold">{step.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{step.text}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <CtaSection
        title="Ready to send a trial request?"
        description="Fill the form and WhatsApp will open with your details ready to send to the academy."
      />
      <PageStructuredData
        path="/how-it-works"
        title="How it works"
        description="The public-facing QSNA learner journey in clear steps."
        trail={[{ name: "How it works" }]}
      />
    </>
  );
}
