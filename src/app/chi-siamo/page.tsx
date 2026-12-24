import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { BRAND, CONTACTS, LEGAL, contactLinks, isPlaceholder } from "@/config/business";
import { AREA, RESPONSE_TIME } from "@/config/home-content";

export const metadata: Metadata = {
  title: "Chi siamo e contatti",
  description: `${BRAND.name} acquista moto usate direttamente dai proprietari a ${AREA}. Dati dell'impresa e modi per contattarci.`,
  alternates: { canonical: "/chi-siamo" },
};

/**
 * Chi siamo e contatti. Solo fatti già confermati dal titolare (src/config/business.ts e src/config/home-content.ts):
 * nessuna storia, numero di moto acquistate, recensione o promessa. I recapiti ancora segnaposto non compaiono.
 */
export default function ChiSiamoPage() {
  const contacts = contactLinks();
  const email = isPlaceholder(CONTACTS.email) ? null : CONTACTS.email;
  const link = "font-semibold underline underline-offset-4";
  return (
    <main className="mx-auto max-w-2xl px-5 py-10 md:py-16">
      <BrandMark />
      <p className="label mt-10 text-concrete">Chi siamo</p>
      <h1 className="display mt-2 text-5xl sm:text-6xl">Chi acquista la tua moto</h1>

      <div className="mt-8 space-y-8 text-base leading-relaxed text-asphalt-soft [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:uppercase [&_h2]:leading-none [&_h2]:text-asphalt">
        <section>
          <h2>Acquisto diretto</h2>
          <p>
            {BRAND.name} acquista moto usate direttamente dai proprietari. Non siamo un portale di annunci, un intermediario o un
            comparatore: la tua richiesta viene gestita da noi e non viene inoltrata a nessun altro. Operiamo a {AREA}.
          </p>
        </section>

        <section>
          <h2>Chi c&apos;è dietro</h2>
          <p>
            {LEGAL.holderName}, {LEGAL.legalForm}. Sede: {LEGAL.address}. Partita IVA {LEGAL.vatNumber}, REA {LEGAL.rea}.
          </p>
        </section>

        <section>
          <h2>Come contattarci</h2>
          <p>
            Il modo più semplice è <Link href="/valuta" className={link}>inviare la richiesta dal sito</Link>: ti ricontattiamo entro {RESPONSE_TIME}.
            In alternativa puoi scriverci:
          </p>
          <ul className="mt-3 space-y-1">
            {contacts.phone && (
              <li>
                Telefono: <a href={contacts.phone.href} className={link}>{contacts.phone.label}</a>
              </li>
            )}
            {contacts.whatsapp && (
              <li>
                <a href={contacts.whatsapp} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp</a>
              </li>
            )}
            {email && (
              <li>
                Email: <a href={`mailto:${email}`} className={link}>{email}</a>
              </li>
            )}
            <li>
              PEC: <a href={`mailto:${LEGAL.pec}`} className={link}>{LEGAL.pec}</a>
            </li>
          </ul>
        </section>
      </div>

      <p className="mt-10">
        <Link href="/" className={link}>← Torna alla home</Link>
      </p>
    </main>
  );
}
