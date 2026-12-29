"use client";

import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useI18n } from "@/i18n/client";
import { whatsappUrl } from "@/lib/whatsapp";

type CtaSectionProps = {
  title: string;
  description: string;
};

export function CtaSection({ title, description }: CtaSectionProps) {
  const { t } = useI18n();

  return (
    <section className="container-qsna py-16">
      <div className="surface relative overflow-hidden p-8 sm:p-12">
        <div className="geometric-panel absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative max-w-2xl">
          <h2 className="font-heading text-2xl font-semibold sm:text-3xl">{title}</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">{description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/free-trial" className={buttonVariants({ size: "lg" })}>
              {t("common.bookFreeTrial")} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              {t("common.whatsappUs")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
