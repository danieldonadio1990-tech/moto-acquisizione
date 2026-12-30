import { BRAND, CONTACTS, LEGAL, isPlaceholder, siteUrl } from "@/config/business";
import { AREA, RESPONSE_TIME } from "@/config/home-content";
import { BRAND_PAGES } from "@/config/seo-pages";

/**
 * Riepilogo del sito per i motori di ricerca basati su intelligenza artificiale (llms.txt).
 * Solo fatti già pubblicati sul sito; si aggiorna da solo dalla configurazione.
 */
export function GET() {
  const base = siteUrl();
  const u = (p: string) => new URL(p, base).toString();
  const lines = [
    `# ${BRAND.name}`,
    "",
    `> ${BRAND.name} acquista moto usate direttamente dai proprietari a ${AREA}. Non è un portale di annunci, un intermediario o un comparatore.`,
    "",
    "## Cosa facciamo",
    `- Acquisto diretto di moto usate da privati a ${AREA}.`,
    `- Il proprietario compila una scheda online (marca, modello, anno, chilometri, condizioni, foto facoltative); rispondiamo entro ${RESPONSE_TIME}.`,
    "- La valutazione iniziale è preliminare: la proposta dipende dalla verifica delle condizioni della moto dal vivo. Non garantiamo una proposta per ogni moto.",
    "- Pagamento con bonifico bancario al momento del passaggio di proprietà; della pratica e delle relative spese ci occupiamo noi.",
    "- Area servita: solo Milano e provincia.",
    "",
    "## Pagine",
    `- [Home](${u("/")}): come funziona e domande frequenti`,
    `- [Vendere la moto a Milano](${u("/vendi-moto-milano")}): guida e marche`,
    ...BRAND_PAGES.map((b) => `- [Vendi la tua ${b.brand} a Milano](${u(`/vendi-moto-milano/${b.slug}`)})`),
    `- [Chi siamo e contatti](${u("/chi-siamo")})`,
    `- [Informativa privacy](${u("/privacy")}) · [Termini](${u("/termini")}) · [Cookie](${u("/cookie")})`,
    "",
    "## Titolare",
    `- ${LEGAL.companyName}, ${LEGAL.address}. P.IVA ${LEGAL.vatNumber}, REA ${LEGAL.rea}.`,
    ...(isPlaceholder(CONTACTS.email) ? [] : [`- Email: ${CONTACTS.email}`]),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
