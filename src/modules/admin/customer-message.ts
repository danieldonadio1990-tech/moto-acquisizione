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

/** Tipi di messaggio tra cui scegliere dal back office. */
export const MESSAGE_KINDS = [
  { id: "offer", label: "Offerta e appuntamento" },
  { id: "no-value", label: "Non la ritiriamo (valore)" },
  { id: "too-far", label: "Non la ritiriamo (zona)" },
] as const;
export type MessageKind = (typeof MESSAGE_KINDS)[number]["id"];

/**
 * Risposte di rifiuto: gentili, senza giudicare la moto («non ha valore» non si scrive mai) e senza inventare motivi.
 * Per la zona: si opera a Milano e provincia (fatto confermato).
 */
function declineMessage(i: CustomerMessageInput, kind: "no-value" | "too-far", area: string): string {
  const name = clean(i.firstName);
  const hello = name ? `Ciao ${name},` : "Ciao,";
  const intro = `${hello} ti scriviamo in merito alla richiesta ${clean(i.code)} (${clean(i.motoName)}) che ci hai inviato su Compriamo Moto. Grazie per averci scelto.`;
  const reason =
    kind === "no-value"
      ? "Dopo aver valutato i dati e le foto, purtroppo per questa moto non siamo in grado di formulare un'offerta di acquisto: non rientra tra quelle che al momento acquistiamo."
      : `Purtroppo la tua moto si trova fuori dalla zona in cui operiamo (${area}), quindi non possiamo ritirarla.`;
  const close =
    kind === "no-value"
      ? "Se in futuro hai un'altra moto da vendere, o se cambiano le condizioni di questa, scrivici pure: valutiamo volentieri."
      : "Se hai un'altra moto da vendere in zona, o se la sposti nella nostra area, scrivici pure: valutiamo volentieri.";
  return [intro, reason, close, "Grazie e buona giornata."].join("\n\n");
}

export function messageFor(kind: MessageKind, i: CustomerMessageInput, area = "Milano e provincia"): string {
  return kind === "offer" ? customerMessage(i) : declineMessage(i, kind, area);
}

export function customerEmailSubject(code: string): string {
  return `La tua richiesta ${clean(code)} - Compriamo Moto`;
}

/** Link mailto: con oggetto e testo precompilati (a capo codificati). */
export function customerMailto(email: string, i: CustomerMessageInput, kind: MessageKind = "offer", area?: string): string {
  const body = `${messageFor(kind, i, area)}\n\nA presto,\nCompriamo Moto`;
  return `mailto:${email}?subject=${encodeURIComponent(customerEmailSubject(i.code))}&body=${encodeURIComponent(body)}`;
}
