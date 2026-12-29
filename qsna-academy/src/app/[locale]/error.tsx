"use client";

import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { buttonVariants } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="container-qsna py-24 text-center">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="mt-3 font-heading text-3xl font-semibold">This section could not load</h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
        Please try again. {error.digest ? `Reference: ${error.digest}` : "No further details are shown in this review build."}
      </p>
      <div className="mt-7 flex justify-center gap-3">
        <button type="button" onClick={reset} className={buttonVariants({ size: "lg" })}>
          Try again
        </button>
        <Link href="/" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Return home
        </Link>
      </div>
    </section>
  );
}
