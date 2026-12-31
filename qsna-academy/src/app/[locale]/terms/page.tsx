import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";

export async function generateMetadata(): Promise<Metadata> {
  return await pageMetadata(
  "Terms",
  "metadata.termsDescription",
  "/terms"
);
};

const sections = [
  {
    title: "Website use",
    text: "This website provides information about Quran & Sunnah Nexus Academy courses, faculty and learning options. Course, schedule and fee details are confirmed by the academy before enrolment.",
  },
  {
    title: "Free trial and enrolment",
    text: "Submitting the free-trial or contact form opens WhatsApp with your details ready to send. A trial or class arrangement is confirmed only after the academy responds and agrees the schedule with you.",
  },
  {
    title: "Fees and payments",
    text: "Monthly tuition is paid by direct bank transfer or international remittance (such as Wise, Remitly or Western Union), as advised by the academy for your country. No payment is required for the 3-day free trial. The academy shares verified payment details after trial and plan confirmation.",
  },
  {
    title: "Refunds and changes",
    text: "If classes are not the right fit within the first 14 days, contact the academy to discuss a refund under the money-back guarantee. Missed classes can be rescheduled with advance notice, and any unused prepaid classes are handled according to the academy's confirmed policy.",
  },
  {
    title: "External links and review",
    text: "WhatsApp and any social links open third-party services with their own terms. These terms are an initial draft and should be reviewed by the academy before public launch.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms"
        description="Initial terms for using the QSNA website, booking a trial, and confirming learning arrangements."
      />
      <section className="container-qsna py-14">
        <div className="mx-auto max-w-3xl space-y-8">
          {sections.map((section) => (
            <section key={section.title} data-reveal="up">
              <h2 className="font-heading text-xl font-semibold">{section.title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{section.text}</p>
            </section>
          ))}
        </div>
      </section>
      <PageStructuredData
        path="/terms"
        title="Terms"
        description="metadata.termsDescription"
        trail={[{ name: "Terms" }]}
      />
    </>
  );
}
