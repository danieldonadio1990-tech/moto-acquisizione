import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TrackedLink } from "@/components/Track";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { btnPrimary } from "@/components/buttons";
import { AREA, RESPONSE_TIME, STEPS } from "@/config/home-content";
import { BRAND_PAGES, brandDescription, brandFromSlug, brandModels, brandTitle } from "@/config/seo-pages";

export function generateStaticParams() {
  return BRAND_PAGES.map((b) => ({ brand: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ brand: string }> }): Promise<Metadata> {
  const brand = brandFromSlug((await params).brand);
  if (!brand) return {};
  return { title: brandTitle(brand), description: brandDescription(brand), alternates: { canonical: `/vendi-moto-milano/${(await params).brand}` } };
}

export default async function BrandPage({ params }: { params: Promise<{ brand: string }> }) {
  const slug = (await params).brand;
  const brand = brandFromSlug(slug);
  if (!brand) notFound();
  const models = brandModels(brand);
  return (
    <>
      <SiteHeader />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Vendere la moto a Milano", path: "/vendi-moto-milano" },
          { name: brand, path: `/vendi-moto-milano/${slug}` },
        ]}
      />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-16">
        <p className="label text-mute">
          <Link href="/vendi-moto-milano" className="underline-offset-4 hover:underline">
            Vendere la moto a Milano
          </Link>{" "}
          · {brand}
        </p>
        <h1 className="display mt-2 text-4xl sm:text-5xl md:text-6xl">{brandTitle(brand)}</h1>
        <p className="mt-5 text-lg leading-relaxed text-fg-soft">
          Compriamo Moto acquista {brand} usate direttamente dai proprietari a {AREA}. Non siamo un portale di annunci né un intermediario: compili la scheda
          con i dati della tua moto e ti ricontattiamo entro {RESPONSE_TIME}.
        </p>
        <div className="mt-6 md:max-w-sm">
          <TrackedLink href="/valuta" event="cta_click" label={`seo-${slug}`} className={`${btnPrimary} w-full justify-between`}>
            <span>Vendi la tua {brand}</span>
            <span aria-hidden="true">→</span>
          </TrackedLink>
        </div>

        {models.length > 0 && (
          <>
            <h2 className="display mt-14 text-3xl sm:text-4xl">Modelli {brand} nel modulo</h2>
            <p className="mt-3 text-fg-soft">
              Tra i modelli {brand} che puoi selezionare nel modulo, con le cilindrate disponibili. Se il tuo non c&apos;è, lo scrivi a mano.
            </p>
            <ul className="mt-5 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
              {models.map((m) => (
                <li key={m.name} className="flex justify-between gap-3 border-b border-edge py-2">
                  <span className="font-semibold">{m.name}</span>
                  <span className="text-sm text-mute">{m.displacements.join(" · ")} cc</span>
                </li>
              ))}
            </ul>
          </>
        )}

        <h2 className="display mt-14 text-3xl sm:text-4xl">Come funziona</h2>
        <ol className="mt-5 space-y-5">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="display flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-plate text-lg text-ink">{i + 1}</span>
              <div>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="mt-1 leading-relaxed text-fg-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6 leading-relaxed text-fg-soft">
          La valutazione iniziale è preliminare: la proposta dipende dalla verifica delle condizioni della moto dal vivo, e non possiamo garantire una proposta per
          ogni moto. Se ci mettiamo d&apos;accordo, il pagamento avviene con bonifico bancario al momento del passaggio di proprietà, di cui ci occupiamo noi.
        </p>

        <h2 className="display mt-14 text-2xl">Altre marche</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {BRAND_PAGES.filter((b) => b.slug !== slug).map((b) => (
            <li key={b.slug}>
              <Link href={`/vendi-moto-milano/${b.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-outline px-4 text-sm font-bold hover:border-fg">
                {b.brand}
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
