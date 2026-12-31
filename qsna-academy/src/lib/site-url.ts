import { defaultLocale } from "@/i18n/config";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "0.0.0.0", "[::1]"]);

function normalizeUrl(value: string | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim().replace(/\/+$/, "");
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (!["http:", "https:"].includes(parsed.protocol)) return null;
    if (LOCAL_HOSTS.has(parsed.hostname)) return null;
    return parsed.toString().replace(/\/+$/, "");
  } catch {
    return null;
  }
}

export function getSiteUrl(): string | null {
  const explicit = normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL);
  if (explicit) return explicit;

  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionHost) return normalizeUrl(`https://${productionHost}`);

  const deploymentHost = process.env.VERCEL_URL?.trim();
  if (deploymentHost) return normalizeUrl(`https://${deploymentHost}`);

  return null;
}

export function isProductionSite(): boolean {
  return process.env.VERCEL_ENV !== "preview";
}

export function siteUrl(path = ""): string | null {
  const base = getSiteUrl();
  if (!base) return null;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${cleanPath === "/" ? "" : cleanPath}`;
}

export function localizedUrl(locale: string, path = "/"): string | null {
  const cleanPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return siteUrl(`/${locale}${cleanPath}`);
}

export function defaultUrl(path = "/"): string | null {
  return localizedUrl(defaultLocale, path);
}
