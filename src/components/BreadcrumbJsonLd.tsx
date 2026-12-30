import { siteUrl } from "@/config/business";

/** Dati strutturati BreadcrumbList: il percorso già visibile nella pagina. */
export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  const base = siteUrl();
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: new URL(it.path, base).toString() })),
  }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
