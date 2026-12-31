import { getCurrentLocale } from "@/i18n/server";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { FaqList } from "@/components/sections/faq-list";
import { CtaSection } from "@/components/sections/cta";
import { getFaqGroups } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";
import { faqPageSchema } from "@/lib/structured-data";
import { PageStructuredData } from "@/components/seo/page-structured-data";

export async function generateMetadata(): Promise<Metadata> {
  return await pageMetadata(
  "FAQ",
  "metadata.faqDescription",
  "/faq"
);
};

export default async function FaqPage() {
  const locale = await getCurrentLocale();
  const groups = await getFaqGroups(locale);

  return (
    <>
      <PageHero
        eyebrow="Questions"
        title="Frequently asked questions"
        description="Clear answers about courses, faculty, trial classes, fees and how to start learning with the academy."
      />
      <section className="container-qsna py-14">
        <FaqList groups={groups} />
      </section>
      <CtaSection
        title="Still have a question?"
        description="Send a message or chat on WhatsApp and the academy will help you choose the right next step."
      />
      <PageStructuredData
        path="/faq"
        title="FAQ"
        description="metadata.faqDescription"
        trail={[{ name: "FAQ" }]}
        extras={[faqPageSchema(groups.flatMap((group) => group.items))].filter(
          (schema): schema is Record<string, unknown> => Boolean(schema)
        )}
      />
    </>
  );
}
