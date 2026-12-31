import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";

export async function generateMetadata(): Promise<Metadata> {
  return await pageMetadata(
  "Privacy policy",
  "metadata.privacyDescription",
  "/privacy-policy"
);
};

const sections = [
  {
    title: "Scope of this website",
    text: "This public website shares information about the academy and its courses. The contact and free-trial forms prepare a WhatsApp message on your device and open WhatsApp when you submit them.",
  },
  {
    title: "Information you choose to share",
    text: "If you submit a form, the details you entered are placed into a WhatsApp message addressed to the academy. The message is sent only if you press Send in WhatsApp. WhatsApp's own terms and privacy policy apply to that conversation.",
  },
  {
    title: "Information not collected here",
    text: "This website does not create accounts, accept payments, track learning progress or store form submissions in a website database.",
  },
  {
    title: "Production stage requirements",
    text: "A later approved stage must define data minimisation, retention, access controls, consent handling for under-18 learners and parent or guardian verification before any real submission service is enabled.",
  },
  {
    title: "Review required",
    text: "This page is an initial draft and requires client and legal review before any public launch.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        description="Initial draft for review. It must be approved by the client and legal adviser before launch."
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
        path="/privacy-policy"
        title="Privacy policy"
        description="metadata.privacyDescription"
        trail={[{ name: "Privacy policy" }]}
      />
    </>
  );
}
