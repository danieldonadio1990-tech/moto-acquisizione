/**
 * Fotografie del sito pubblico.
 *
 * FINCHÉ `src` È null il sito NON mostra nessuna immagine e usa una composizione pulita di colori e tipografia
 * (nessuna illustrazione, nessuna immagine sintetica). Per usare una fotografia vera:
 *   1. copia il file in `public/photos/` (JPG o WebP, sotto i 250 KB);
 *   2. scrivi il percorso in `src` (es. "/photos/hero-moto-milano.jpg") e le dimensioni reali;
 *      HERO sostitutiva generata: usa un file ad alta risoluzione (min. 1600 px di larghezza, mai l'anteprima di Canva),
 *      imposta `generated: true`, alt descrittivo e generico (non «una strada di Milano») e nessun `credit`.
 *   3. per le foto vere compila `credit` (autore, licenza, link alla pagina della licenza) e aggiungi la riga a docs/CREDITI-FOTO.md.
 * Il crediti compaiono nel footer ("Crediti fotografici"). Servono solo foto reali con diritti d'uso verificati.
 */
export type PhotoCredit = {
  author: string;
  /** es. "CC BY-SA 4.0", "CC0", "Foto propria" */
  license: string;
  /** pagina di origine / licenza, per la verifica */
  url?: string;
};

export type SiteImage = {
  src: string | null;
  alt: string;
  /** punto focale (CSS object-position, es. "50% 70%") per il ritaglio su desktop e, se indicato, su smartphone */
  focal?: string;
  focalMobile?: string;
  /** dimensioni reali del file quando `src` è impostato */
  width: number;
  height: number;
  credit?: PhotoCredit;
  /**
   * true per un'immagine generata (non una fotografia): niente credito CC di terzi. Per scelta del titolare il sito non
   * riporta diciture sulle immagini generate. Mai per rappresentare un modello specifico.
   */
  generated?: boolean;
  /** true per una foto scattata dall'azienda ai propri mezzi (sfondo sostituito): nessun credito di terzi da mostrare. */
  own?: boolean;
};

export const IMAGES = {
  /** Hero desktop/tablet, cornice 4:3. 1600 x 1200 px. */
  hero: { src: "/photos/garage-hero.webp", alt: "Sei scooter usati disposti su due file, neri, grigi e uno blu", width: 1600, height: 1200, focal: "50% 60%", own: true },
  /** Hero smartphone (verticale, 4:5): scooter in basso, spazio libero in alto per il titolo. 1080 x 1350 px. */
  hero_mobile: { src: "/photos/garage-hero-mobile.webp", alt: "Quattro scooter usati: due neri, uno blu e uno grigio", width: 1080, height: 1350, focal: "50% 100%", own: true },
  /** Scooter singoli, verticali (4:5). 1200 x 1500 px. */
  moto_1: { src: "/photos/garage-1.webp", alt: "Scooter bianco con sella rossa, ripreso di tre quarti", width: 1200, height: 1500, focal: "50% 55%", own: true },
  moto_2: { src: "/photos/garage-2.webp", alt: "Scooter blu e nero, ripreso di tre quarti", width: 1200, height: 1500, focal: "50% 55%", own: true },
  /** Sezione «Prima di accettare»: due scooter affiancati, 4:3. 1200 x 900 px. */
  consegna: { src: "/photos/garage-coppia.webp", alt: "Due scooter grigi usati, uno accanto all'altro", width: 1200, height: 900, own: true },
  /** Dettaglio, verticale (4:5). 1200 x 1500 px. */
  dettaglio: { src: "/photos/garage-dettaglio.webp", alt: "Dettaglio del faro anteriore di uno scooter", width: 1200, height: 1500, focal: "50% 50%", own: true },
} as const satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof IMAGES;

/** true se l'immagine è generata (registrata nel codice; il sito non mostra diciture). */
export const isGenerated = (id: ImageKey): boolean => Boolean((IMAGES[id] as SiteImage).generated);

/** true se almeno un'immagine in uso è generata (per la nota nel footer). */
export function hasGeneratedImages(): boolean {
  return (Object.values(IMAGES) as SiteImage[]).some((i) => i.src && i.generated);
}

/** Crediti delle foto effettivamente in uso (per il footer). */
export function photoCredits(): { id: ImageKey; credit: PhotoCredit }[] {
  const out: { id: ImageKey; credit: PhotoCredit }[] = [];
  for (const [id, img] of Object.entries(IMAGES) as [ImageKey, SiteImage][]) {
    if (img.src && img.credit) out.push({ id, credit: img.credit });
  }
  return out;
}
