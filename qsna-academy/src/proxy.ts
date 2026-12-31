import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";

const LOCALE_COOKIE = "qsna-locale";

function preferredLocale(request: NextRequest): Locale {
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(cookie)) return cookie;

  const acceptLanguage = request.headers.get("accept-language") ?? "";
  const lower = acceptLanguage.toLowerCase();
  if (lower.includes("ur")) return "ur";
  if (lower.includes("ar")) return "ar";
  return defaultLocale;
}

function withLocaleCookie(response: NextResponse, locale: Locale) {
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1];

  if (isLocale(firstSegment)) {
    return withLocaleCookie(NextResponse.next(), firstSegment);
  }

  const locale = preferredLocale(request);
  const url = request.nextUrl.clone();
  const legacyTeacherProfile = /^\/teachers\/[^/]+\/?$/.test(pathname);
  if (legacyTeacherProfile) {
    url.pathname = `/${locale}/teachers`;
  } else {
    url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  }

  return withLocaleCookie(
    NextResponse.redirect(url, legacyTeacherProfile ? 308 : 307),
    locale
  );
}

export const config = {
  matcher: [
    "/((?!api|_next|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)",
  ],
};
