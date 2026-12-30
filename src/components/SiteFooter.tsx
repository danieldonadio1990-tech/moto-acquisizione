import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { BRAND, CONTACTS, LEGAL, contactLinks, isPlaceholder } from "@/config/business";
import { photoCredits } from "@/config/images";

/** Footer: mostra solo i dati aziendali già compilati; i segnaposto non compaiono mai in pagina. */
export function SiteFooter() {
  const company = [LEGAL.companyName, LEGAL.address].filter((v) => !isPlaceholder(v)).join(", ");
  const vat = isPlaceholder(LEGAL.vatNumber) ? null : `${LEGAL.vatNumber}${LEGAL.rea ? ` · REA ${LEGAL.rea}` : ""}`;
  const contacts = contactLinks();
  const email = isPlaceholder(CONTACTS.email) ? null : CONTACTS.email;
  const credits = photoCredits();
  return (
    <footer className="border-t border-edge bg-card pb-28 md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between lg:px-8">
        <div>
          <BrandMark size="sm" />
          <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-mute">
            Acquisto diretto di moto usate dai proprietari. {BRAND.area}.
          </p>
          {(company || vat) && (
            <p className="mt-2 text-sm text-mute">
              {company}
              {company && vat ? ". " : ""}
              {vat ? `P.IVA ${vat}` : ""}
            </p>
          )}
        </div>
        {(contacts.whatsapp || contacts.phone || email) && (
          <div className="flex flex-col text-sm font-bold">
            <p className="text-xs uppercase tracking-wider text-mute">Contatti</p>
            {contacts.phone && (
              <a href={contacts.phone.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                Telefono {contacts.phone.label}
              </a>
            )}
            {contacts.whatsapp && (
              <a href={contacts.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                WhatsApp
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                {email}
              </a>
            )}
          </div>
        )}
        <nav aria-label="Informazioni" className="flex flex-col text-sm font-bold">
          <Link href="/#come-funziona" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            Come funziona
          </Link>
          <Link href="/valuta" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            Vendi la tua moto
          
       </Link>
          <Link href="/vendi-moto-milano" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            Vendere la moto a Milano
          </Link>
          <Link href="/chi-siamo" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            Chi siamo
          </Link>
          <Link href="/privacy" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            Informativa privacy
          
       </Link>
          <Link href="/termini" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            Termini e condizioni
          </Link>
          <Link href="/cookie" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            Cookie
          </Link>
        </nav>
      </div>
      {credits.length > 0 && (
        <div className="mx-auto max-w-6xl px-4 pb-6 text-xs text-mute sm:px-6 lg:px-8">
          {credits.length > 0 && <p className="font-bold">Crediti fotografici</p>}
          <ul className="mt-1 space-y-0.5">
            {credits.map(({ id, credit }) => (
              <li key={id}>
                {credit.author} — {credit.license}
                {credit.url ? (
                  <>
                    {" "}
                    (<a href={credit.url} className="underline" target="_blank" rel="noopener noreferrer">fonte</a>)
                  </>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      )}
    </footer>
  );
}
