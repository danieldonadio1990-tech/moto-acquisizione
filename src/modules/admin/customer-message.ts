/**
 * Messaggio predefinito al cliente (WhatsApp ed email dal back office), con l'offerta se è già stata registrata.
 * Solo fatti confermati: l'importo è sempre «da confermare dopo la verifica dal vivo»; pagamento con bonifico al passaggio di
 * proprietà, pratica e spese a carico di Compriamo Moto. Nessuna promessa di pagamento immediato né di gratuità.
 */
export type CustomerMessageInput = {
  firstName: string;
  code: string;
  motoName: string;
  /** Importo dell'offerta in corso (euro interi), se esiste */
  offerAmount?: number | null;
};

const eur = new Intl.NumberFormat("it-IT", { maximumFractionDigits: 0, useGrouping: "always" });

const clean = (v: string) => v.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim();

export function customerMessage(i: CustomerMessageInput): string {
  const name = clean(i.firstName);
  const hello = name ? `Ciao ${name},` : "Ciao,";
  const offer =
    typeof i.offerAmount === "number" && i.offerAmount > 0
      ? `Dai dati e dalle foto che ci hai inviato, la nostra offerta è di ${eur.format(i.offerAmount)} €. L'importo è confermato dopo la verifica della moto dal vivo.`
      : "Stiamo valutando i dati e le foto che ci hai inviato e ti comunichiamo a breve la nostra offerta, da confermare dopo la verifica della moto dal vivo.";
  return [
    `${hello} ti contattiamo in merito alla richiesta ${clean(i.code)} (${clean(i.motoName)}) che ci hai inviato su Compriamo Moto.`,
    offer,
    "Se ti va, possiamo organizzare un primo appuntamento per vedere la moto e, se siamo d'accordo, concludere nello stesso incontro. Il pagamento avviene con bonifico al momento del passaggio di proprietà: della pratica e delle relative spese ci occupiamo noi.",
    "Quando saresti disponibile nei prossimi giorni?",
  ].join("\n\n");
}

export function customerEmailSubject(code: string): string {
  return `La tua richiesta ${clean(code)} - Compriamo Moto`;
}

/** Link mailto: con oggetto e testo precompilati (a capo codificati). */
export function customerMailto(email: string, i: CustomerMessageInput): string {
  const body = `${customerMessage(i)}\n\nA presto,\nCompriamo Moto`;
  return `mailto:${email}?subject=${encodeURIComponent(customerEmailSubject(i.code))}&body=${encodeURIComponent(body)}`;
}
