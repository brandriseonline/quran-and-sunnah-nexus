import { getCurrentLocale } from "@/i18n/server";
import type { Metadata } from "next";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { ArrowRight, Clock3, Globe2 } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { siteConfig } from "@/data/site-config";
import { getCourses } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  return await pageMetadata(
  "Contact",
  "Contact QSNA by WhatsApp or the online enquiry form for courses, scheduling and free trials.",
  "/contact"
);
};

export default async function ContactPage() {
  const locale = await getCurrentLocale();
  const courses = await getCourses(locale);

  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Contact the academy"
        description="Send a message and the academy will get back to you about courses, scheduling or a free trial."
      >
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ size: "lg" }),
            "bg-brand-gold text-brand-ivory hover:bg-brand-gold/90"
          )}
        >
          <WhatsAppIcon className="size-4" aria-hidden="true" /> Chat on WhatsApp
        </a>
        <Link
          href="/free-trial"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "border-white/40 bg-white/5 text-white hover:bg-white/10 hover:text-white"
          )}
        >
          Book a free trial
        </Link>
      </PageHero>

      <section className="container-qsna py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.45fr] lg:gap-14">
          <aside data-reveal="left" className="space-y-6">
            <div>
              <p className="eyebrow">We are here to help</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                Questions about a course, schedule or fee?
              </h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
                Share your question through the form and the academy can reply with the
                most useful next step. WhatsApp remains the fastest option for quick
                scheduling questions.
              </p>
            </div>

            <div className="space-y-4">
              <div className="surface p-5">
                <div className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-emerald/10 text-brand-emerald">
                    <WhatsAppIcon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-foreground">
                      WhatsApp
                    </h3>
                    <a
                      href={whatsappUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex text-sm font-semibold text-brand-emerald underline-offset-4 hover:underline"
                    >
                      {siteConfig.whatsapp.displayNumber}
                    </a>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      Fastest channel for quick questions and scheduling.
                    </p>
                  </div>
                </div>
              </div>

              <div className="surface p-5">
                <div className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-emerald/10 text-brand-emerald">
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-foreground">
                      Email
                    </h3>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="mt-1 inline-flex text-sm font-semibold text-brand-emerald underline-offset-4 hover:underline"
                    >
                      {siteConfig.contact.email}
                    </a>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      You can also email the academy directly.
                    </p>
                  </div>
                </div>
              </div>

              <div className="surface p-5">
                <div className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-emerald/10 text-brand-emerald">
                    <Globe2 className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-foreground">
                      Online classes
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      One-to-one live classes are arranged across global time zones,
                      including mornings, afternoons and evenings.
                    </p>
                  </div>
                </div>
              </div>

              <div className="surface p-5">
                <div className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-emerald/10 text-brand-emerald">
                    <Clock3 className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-foreground">
                      Response
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      The academy will reply using your preferred contact method. Include
                      course and timetable details for a clearer answer.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-gold/30 bg-brand-gold/5 p-6">
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Ready to try a class?
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                You do not need to wait for a reply. Book a complimentary 3-day free
                trial and meet a teacher first.
              </p>
              <Link
                href="/free-trial"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mt-5 bg-brand-gold text-brand-ivory hover:bg-brand-gold/90"
                )}
              >
                Book free trial <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>

          <ContactForm
            courses={courses.map((course) => ({ id: course.slug, title: course.title }))}
          />
        </div>
      </section>
      <PageStructuredData
        path="/contact"
        title="Contact"
        description="Contact QSNA by WhatsApp or the online enquiry form for courses, scheduling and free trials."
        trail={[{ name: "Contact" }]}
      />
    </>
  );
}
