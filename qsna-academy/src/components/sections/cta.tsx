import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/whatsapp";

type CtaSectionProps = {
  title: string;
  description: string;
};

export function CtaSection({ title, description }: CtaSectionProps) {
  return (
    <section className="container-qsna py-16">
      <div className="surface relative overflow-hidden p-8 sm:p-12">
        <div className="geometric-panel absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative max-w-2xl">
          <h2 className="font-heading text-2xl font-semibold sm:text-3xl">{title}</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">{description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/free-trial" className={buttonVariants({ size: "lg" })}>
              Request a free trial <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
