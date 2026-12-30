import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TrackedLink } from "@/components/Track";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { btnPrimary } from "@/components/buttons";
import { BRAND } from "@/config/business";
import { AREA, RESPONSE_TIME, STEPS, WHO_BUYS } from "@/config/home-content";
import { BRAND_PAGES } from "@/config/seo-pages";

export const metadata: Metadata = {
  title: "Vendere la moto a Milano e provincia",
  description: `${BRAND.name} acquista moto usate direttamente dai proprietari a ${AREA}. Compili la scheda, ti ricontattiamo entro ${RESPONSE_TIME} con una proposta d'acquisto.`,
  alternates: { canonical: "/vendi-moto-milano" },
};

/** Pagina di approfondimento per chi cerca «vendere la moto a Milano». Solo fatti già pubblicati nella home. */
export default function VendiMotoMilanoPage() {
  return (
    <>
      <SiteHeader />
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Vendere la moto a Milano", path: "/vendi-moto-milano" }]} />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-16">
        <p className="label text-mute">Acquisto diretto · {AREA}</p>
        <h1 className="display mt-2 text-4xl sm:text-5xl md:text-6xl">Vendere la moto a Milano e provincia</h1>
        <p className="mt-5 text-lg leading-relaxed text-fg-soft">
          {WHO_BUYS.body} Operiamo a {AREA}: compili la scheda con i dati della moto e, se vuoi, le foto, e ti ricontattiamo entro {RESPONSE_TIME}.
        </p>
        <div className="mt-6 md:max-w-sm">
          <TrackedLink href="/valuta" event="cta_click" label="seo-hub" className={`${btnPrimary} w-full justify-between`}>
            <span>Vendi la tua moto</span>
            <span aria-hidden="true">→</span>
          </TrackedLink>
        </div>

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
          Il pagamento avviene con bonifico bancario, al momento del passaggio di proprietà, e della pratica e delle relative spese ci occupiamo noi. La
          valutazione iniziale è preliminare: la proposta dipende dalla verifica delle condizioni della moto dal vivo, e non possiamo garantire una proposta per ogni moto.
        </p>

        <h2 className="display mt-14 text-3xl sm:text-4xl">Che marca è la tua moto?</h2>
        <p className="mt-3 text-fg-soft">Valutiamo moto di ogni marca. Scegli la tua per vedere i modelli che trovi nel modulo.</p>
        <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {BRAND_PAGES.map((b) => (
            <li key={b.slug}>
              <Link
                href={`/vendi-moto-milano/${b.slug}`}
                className="flex min-h-14 items-center justify-center rounded-xl border-2 border-outline bg-card px-3 text-center font-bold transition-colors hover:border-fg"
              >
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
