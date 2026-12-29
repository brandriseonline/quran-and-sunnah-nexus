import type { Locale } from "@/i18n/config";

export function stripLocale(pathname: string): string {
  const parts = pathname.split("/");
  if (parts[1] === "en" || parts[1] === "ur" || parts[1] === "ar") {
    return `/${parts.slice(2).join("/")}` || "/";
  }
  return pathname || "/";
}

export function localizedHref(locale: Locale, pathname: string): string {
  const path = stripLocale(pathname);
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
