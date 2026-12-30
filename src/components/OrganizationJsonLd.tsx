import { BRAND, CONTACTS, LEGAL, isPlaceholder, siteUrl } from "@/config/business";

/**
 * Dati strutturati (Organization, WebSite, Service): solo ciò che il sito già pubblica — nome, sito, logo, email, area servita,
 * P.IVA del piè di pagina. Nessun indirizzo come punto vendita (la sede legale non è un negozio aperto al pubblico). Nessuna recensione, valutazione, prezzo né orari: non sono confermati.
 */
function jsonLd() {
  const base = siteUrl();
  const org = new URL("/#organizzazione", base).toString();
  const logo = new URL("/icons/icon-512.png", base).toString();
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: BRAND.name,
        alternateName: ["Compriamo Moto Milano"],
        legalName: LEGAL.holderName,
        url: base.origin,
        logo,
        image: logo,
        description: BRAND.description,
        areaServed: { "@type": "AdministrativeArea", name: BRAND.area },
        ...(isPlaceholder(LEGAL.vatNumber) ? {} : { vatID: `IT${LEGAL.vatNumber}` }),
        ...(isPlaceholder(CONTACTS.email) ? {} : { email: CONTACTS.email }),
      },
      { "@type": "WebSite", "@id": new URL("/#sito", base).toString(), url: base.origin, name: BRAND.name, inLanguage: "it-IT", publisher: { "@id": org } },
      {
        "@type": "Service",
        "@id": new URL("/#servizio", base).toString(),
        name: "Acquisto diretto di moto usate",
        serviceType: "Acquisto di moto usate dai privati",
        description: "Acquistiamo moto usate direttamente dai proprietari: compili la scheda e ricevi una proposta d'acquisto, risposta entro 24-48 ore.",
        provider: { "@id": org },
        areaServed: { "@type": "AdministrativeArea", name: BRAND.area },
        url: base.origin,
      },
    ],
  }).replace(/</g, "\\u003c");
}

export function OrganizationJsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd() }} />;
}
