import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/business";
import { BRAND_PAGES } from "@/config/seo-pages";

/** Solo le pagine pubbliche da indicizzare (il funnel /valuta e l'admin restano fuori). */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return [
    { url: new URL("/", base).toString(), changeFrequency: "monthly", priority: 1 },
    { url: new URL("/vendi-moto-milano", base).toString(), changeFrequency: "monthly", priority: 0.8 },
    ...BRAND_PAGES.map((b) => ({ url: new URL(`/vendi-moto-milano/${b.slug}`, base).toString(), changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: new URL("/chi-siamo", base).toString(), changeFrequency: "yearly", priority: 0.3 },
    { url: new URL("/termini", base).toString(), changeFrequency: "yearly", priority: 0.2 },
    { url: new URL("/cookie", base).toString(), changeFrequency: "yearly", priority: 0.2 },
    { url: new URL("/privacy", base).toString(), changeFrequency: "yearly", priority: 0.2 },
  ];
}
