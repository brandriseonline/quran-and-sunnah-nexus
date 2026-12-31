import type { MetadataRoute } from "next";
import { getSiteUrl, isProductionSite } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();
  const indexable = isProductionSite();

  return {
    rules: {
      userAgent: "*",
      ...(indexable ? { allow: "/", disallow: ["/api/"] } : { disallow: "/" }),
    },
    ...(baseUrl && indexable ? { sitemap: `${baseUrl}/sitemap.xml` } : {}),
  };
}
