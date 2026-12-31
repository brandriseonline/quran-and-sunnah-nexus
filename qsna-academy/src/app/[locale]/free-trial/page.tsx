import { getCurrentLocale } from "@/i18n/server";
import type { Metadata } from "next";
import { Clock3, ShieldCheck, Video } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { FreeTrialForm } from "@/components/forms/free-trial-form";
import { siteConfig } from "@/data/site-config";
import { getCourses } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { whatsappUrl } from "@/lib/whatsapp";

export async function generateMetadata(): Promise<Metadata> {
  return await pageMetadata(
  "Book a Free Trial",
  "Book a complimentary 3-day QSNA trial and learn what the first classes include.",
  "/free-trial",
  { keywords: "metadata.trialKeywords" }
);
};

const expectations = [
  {
    icon: Video,
    title: "Live one-to-one classes",
    description: "Complimentary trial classes with a qualified instructor to understand level, goals and learning style.",
  },
  {
    icon: Clock3,
    title: "3-day free trial",
    description: "Three trial classes across three days so you can experience the teaching before enrolling.",
  },
  {
    icon: ShieldCheck,
    title: "Only essential details",
    description: "A short request form securely sends only the essential details to the academy.",
  },
];

export default async function FreeTrialPage() {
  const locale = await getCurrentLocale();
  const courses = await getCourses(locale);

  return (
    <>
      <PageHero
        eyebrow="Free trial"
        title="Book your 3-day free trial"
        description="Share only the essentials so we can arrange your complimentary 3-day trial and discuss the right starting point for you."
      />

      <section className="container-qsna grid gap-12 py-16 lg:grid-cols-[0.85fr_1.65fr] lg:gap-16">
        <aside data-reveal="left" className="space-y-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-gold uppercase">What the trial includes</p>
            <h2 className="mt-3 font-heading text-2xl font-semibold text-foreground">A calm first conversation</h2>
            <div className="mt-7 space-y-6">
              {expectations.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-emerald/10 text-brand-emerald">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-foreground">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card/60 p-6">
            <WhatsAppIcon className="size-5 text-brand-gold" aria-hidden="true" />
            <h2 className="mt-4 font-heading text-lg font-semibold text-foreground">Prefer to ask first?</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              WhatsApp is available for enquiries: {siteConfig.whatsapp.displayNumber}.
            </p>
            <a
              href={whatsappUrl("Assalam-o-Alaikum! I have a question about the 3-day free trial.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex text-sm font-semibold text-brand-emerald underline underline-offset-4"
            >
              Open WhatsApp
            </a>
          </div>
        </aside>

        <FreeTrialForm courses={courses.map((course) => ({ id: course.slug, title: course.title }))} />
      </section>
      <PageStructuredData
        path="/free-trial"
        title="Book a Free Trial"
        description="Book a complimentary 3-day QSNA trial and learn what the first classes include."
        trail={[{ name: "Book a Free Trial" }]}
      />
    </>
  );
}
