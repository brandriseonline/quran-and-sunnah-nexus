import { LocaleLink as Link } from "@/components/i18n/locale-link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container-qsna py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-heading text-3xl font-semibold">This page was not found</h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
        The link may be outdated, or this demo entry may not be available in the review build.
      </p>
      <Link href="/" className={buttonVariants({ size: "lg", className: "mt-7" })}>
        Return home
      </Link>
    </section>
  );
}
