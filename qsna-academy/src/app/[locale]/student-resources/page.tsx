import type { Metadata } from "next";
import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { ArrowRight, BookOpenText, CircleHelp, Newspaper, Route, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";

export async function generateMetadata(): Promise<Metadata> {
  return await pageMetadata(
  "Student Resources",
  "Helpful public links for QSNA learners, collected in one place.",
  "/student-resources"
);
};

const resources = [
  {
    icon: Route,
    title: "Learning paths",
    description: "See how courses are arranged into longer study routes.",
    href: "/learning-paths",
    action: "View paths",
  },
  {
    icon: BookOpenText,
    title: "Course catalogue",
    description: "Browse the full catalogue by level, category and format.",
    href: "/courses",
    action: "Browse courses",
  },
  {
    icon: CircleHelp,
    title: "Frequently asked questions",
    description: "Find answers about trials, online classes and getting started.",
    href: "/faq",
    action: "Read FAQ",
  },
  {
    icon: Newspaper,
    title: "Blog & articles",
    description: "Read practical articles on Quran, Arabic and Islamic studies.",
    href: "/blog",
    action: "Read articles",
  },
  {
    icon: ShieldCheck,
    title: "Privacy notice",
    description: "Read how the academy handles privacy and personal information.",
    href: "/privacy-policy",
    action: "View notice",
  },
];

export default function StudentResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Student resources"
        description="A small collection of public links to help learners explore the academy before booking a trial."
      />

      <section className="container-qsna py-16">
        <div className="grid gap-5 md:grid-cols-2">
          {resources.map(({ icon: Icon, title, description, href, action }) => (
            <Card key={href} className="surface flex flex-col p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-emerald/10 text-brand-emerald">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-heading text-xl font-semibold text-foreground">{title}</h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{description}</p>
              <Button variant="link" asChild className="mt-5 justify-start px-0 text-brand-emerald">
                <Link href={href}>
                  {action} <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </Card>
          ))}
        </div>
      </section>
      <PageStructuredData
        path="/student-resources"
        title="Student Resources"
        description="Helpful public links for QSNA learners, collected in one place."
        trail={[{ name: "Student Resources" }]}
      />
    </>
  );
}
