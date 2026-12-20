import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { LEGAL } from "@/config/business";

export const metadata: Metadata = { title: "Cookie", alternates: { canonical: "/cookie" } };

/**
 * Cookie e dati nel browser. Descrive solo ciò che il codice fa davvero (verificato: nessun cookie ai visitatori, nessuno strumento di
 * analisi o pubblicità di terzi; sessionStorage per il modulo e le statistiche anonime; cookie tecnico solo per l'area riservata).
 * Se si aggiunge un cookie o uno strumento di terzi, aggiornare questa pagina, l'informativa privacy e valutare un banner di consenso.
 */
export default function CookiePage() {
  const link = "font-semibold underline underline-offset-4";
  return (
    <main className="mx-auto max-w-2xl px-5 py-10 md:py-16">
      <BrandMark />
      <p className="label mt-10 text-concrete">Cookie</p>
      <h1 className="display mt-2 text-5xl sm:text-6xl">Cookie e dati nel tuo browser</h1>

      <div className="mt-8 space-y-8 text-base leading-relaxed text-asphalt-soft [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:uppercase [&_h2]:leading-none [&_h2]:text-asphalt">
        <section>
          <h2>In breve</h2>
          <p>
            Questo sito <strong>non imposta cookie ai visitatori</strong> e non usa strumenti di analisi, pubblicità o tracciamento di
            terze parti. Per questo non mostra un banner dei cookie.
          </p>
        </section>

        <section>
          <h2>Che cosa conserva il tuo browser</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong>Dati del modulo</strong>: mentre compili la richiesta, i dati inseriti restano nella scheda aperta (
              <em>sessionStorage</em>) così non li perdi se ricarichi la pagina.
            </li>
            <li>
              <strong>Identificativo casuale e parametri del link</strong>: servono a contare in forma aggregata visite, clic e passaggi
              del modulo. Non sono collegati al tuo nome né alla tua richiesta.
            </li>
          </ul>
          <p className="mt-2">Tutto questo si cancella quando chiudi la scheda.</p>
        </section>

        <section>
          <h2>Area riservata</h2>
          <p>
            Solo chi gestisce le richieste, accedendo all&apos;area riservata, riceve un cookie tecnico di sessione necessario
            all&apos;accesso. Non riguarda i visitatori del sito.
          </p>
        </section>

        <section>
          <h2>Domande</h2>
          <p>
            Maggiori dettagli nell&apos;<Link href="/privacy" className={link}>informativa privacy</Link>. Per qualsiasi domanda scrivi
            a <a href={`mailto:${LEGAL.privacyEmail}`} className={link}>{LEGAL.privacyEmail}</a>.
          </p>
        </section>
      </div>

      <p className="mt-10">
        <Link href="/" className={link}>← Torna alla home</Link>
      </p>
    </main>
  );
}
