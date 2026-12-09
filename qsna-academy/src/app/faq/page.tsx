import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { FaqList } from "@/components/sections/faq-list";
import { CtaSection } from "@/components/sections/cta";
import { getFaqGroups } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "FAQ",
  "Answers to common questions about Quran & Sunnah Nexus Academy courses, classes, fees and enrolment."
);

export default async function FaqPage() {
  const groups = await getFaqGroups();

  return (
    <>
      <PageHero
        eyebrow="Questions"
        title="Frequently asked questions"
        description="Clear answers about courses, teachers, trial classes, fees and how to start learning with the academy."
      />
      <section className="container-qsna py-14">
        <FaqList groups={groups} />
      </section>
      <CtaSection
        title="Still have a question?"
        description="Send a message or chat on WhatsApp and the academy will help you choose the right next step."
      />
    </>
  );
}
