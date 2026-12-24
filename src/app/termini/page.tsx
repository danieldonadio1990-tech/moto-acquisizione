import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { BRAND, LEGAL } from "@/config/business";
import { AREA, RESPONSE_TIME } from "@/config/home-content";

export const metadata: Metadata = { title: "Termini e condizioni", alternates: { canonical: "/termini" } };

/**
 * Termini e condizioni d'uso. BOZZA da far rivedere dal consulente prima della pubblicazione definitiva: riprende solo ciò che il sito dice già
 * (acquisto diretto, nessun impegno, valutazione preliminare, pagamento con bonifico al passaggio di proprietà, pratica a carico di
 * Compriamo Moto) e clausole generali. Nessuna garanzia, tempo o importo non confermato dal titolare.
 */
export default function TerminiPage() {
  const link = "font-semibold underline underline-offset-4";
  return (
    <main className="mx-auto max-w-2xl px-5 py-10 md:py-16">
      <BrandMark />
      <p className="label mt-10 text-concrete">Termini</p>
      <h1 className="display mt-2 text-5xl sm:text-6xl">Termini e condizioni</h1>

      <div className="mt-8 space-y-8 text-base leading-relaxed text-asphalt-soft [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:uppercase [&_h2]:leading-none [&_h2]:text-asphalt [&_li]:mt-1.5 [&_ul]:list-disc [&_ul]:pl-5">
        <section>
          <h2>Chi siamo</h2>
          <p>
            Il sito {BRAND.name} è gestito da {LEGAL.holderName}, {LEGAL.legalForm}, {LEGAL.address}, partita IVA {LEGAL.vatNumber}, REA {LEGAL.rea}.
          </p>
        </section>

        <section>
          <h2>Che cosa offre il sito</h2>
          <p>
            Il sito permette di inviare una richiesta di valutazione per vendere una moto usata a {BRAND.name}, che la acquista direttamente
            dal proprietario a {AREA}. Non è un portale di annunci, un intermediario o un comparatore: la richiesta viene gestita da noi e
            non viene inoltrata a terzi.
          </p>
        </section>

        <section>
          <h2>Nessun impegno</h2>
          <ul>
            <li>Inviare la richiesta e ricevere una proposta non ti obbliga a vendere e non obbliga noi ad acquistare.</li>
            <li>
              La valutazione iniziale è preliminare: la proposta dipende dai dati forniti e dalla verifica delle condizioni della moto.
            </li>
            <li>
              Dopo la richiesta ti ricontattiamo entro {RESPONSE_TIME} ai recapiti che indichi. Non possiamo garantire una proposta per ogni moto.
            </li>
          </ul>
        </section>

        <section>
          <h2>Se si raggiunge un accordo</h2>
          <p>
            L&apos;eventuale acquisto si perfeziona solo con l&apos;accordo tra te e {BRAND.name} sulle condizioni e con il passaggio di
            proprietà. Il pagamento avviene con bonifico bancario, al momento del passaggio di proprietà; della pratica e delle relative
            spese ci occupiamo noi. Consegna e ritiro si definiscono insieme.
          </p>
        </section>

        <section>
          <h2>Che cosa ti chiediamo</h2>
          <ul>
            <li>Dati e risposte veritieri e completi sulla moto e sulle sue condizioni.</li>
            <li>Di essere il proprietario della moto o di avere il diritto di venderla.</li>
            <li>Foto solo della moto, senza persone e senza documenti.</li>
            <li>Un uso corretto del sito: non è consentito inviare richieste false o in modo ripetuto e automatico.</li>
          </ul>
          <p className="mt-2">
            Se i dati risultano diversi da quelli dichiarati, la proposta può cambiare o decadere.
          </p>
        </section>

        <section>
          <h2>Dati personali</h2>
          <p>
            Il trattamento dei tuoi dati è descritto nell&apos;<Link href="/privacy" className={link}>informativa privacy</Link>; sui cookie
            vedi la <Link href="/cookie" className={link}>pagina cookie</Link>.
          </p>
        </section>

        <section>
          <h2>Contenuti del sito</h2>
          <p>
            Testi, grafica, marchio e immagini del sito appartengono a {LEGAL.holderName} o ai rispettivi titolari e non possono essere
            riprodotti senza autorizzazione.
          </p>
        </section>

        <section>
          <h2>Legge applicabile e modifiche</h2>
          <p>
            Questi termini sono regolati dalla legge italiana; restano ferme le tutele che la legge riconosce ai consumatori. Possiamo
            aggiornarli: la versione in vigore è sempre quella pubblicata su questa pagina.
          </p>
        </section>

        <section>
          <h2>Contatti</h2>
          <p>
            Per qualsiasi domanda scrivi a <a href={`mailto:${LEGAL.privacyEmail}`} className={link}>{LEGAL.privacyEmail}</a>.
          </p>
        </section>
      </div>

      <p className="mt-10">
        <Link href="/" className={link}>← Torna alla home</Link>
      </p>
    </main>
  );
}
