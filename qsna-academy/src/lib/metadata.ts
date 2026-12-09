import type { Metadata } from "next";
import { siteConfig } from "@/data/site-config";

export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${siteConfig.shortName}`,
      description,
      siteName: siteConfig.name,
      type: "website",
    },
    robots: { index: false, follow: false },
  };
}
