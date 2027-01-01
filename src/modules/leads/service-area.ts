import { COMUNI_LOMBARDIA, COMUNI_LOMBARDIA_STORICI } from "./comuni-lombardia";

/**
 * Le richieste si possono inviare solo dalla Lombardia: conta il comune scritto nel modulo.
 * Stesso controllo nel browser e sul server (via contactStepSchema). Nessuna posizione GPS o IP.
 */

const PROVINCE_LOMBARDIA = new Set(["mi", "mb", "bg", "bs", "co", "cr", "lc", "lo", "mn", "pv", "so", "va"]);

/** Ignora maiuscole, accenti, apostrofi e trattini; "S. Donato", "San Donato" e "Sant'…" diventano equivalenti. */
function key(raw: string): string {
  return raw
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\b(?:san|santo|santa|sant)\b/g, "s");
}

const KEYS = new Set([...COMUNI_LOMBARDIA, ...COMUNI_LOMBARDIA_STORICI].map(key));

export function isLombardia(city: string): boolean {
  let k = key(city).replace(/\b\d{5}\b/g, " ").replace(/\s+/g, " ").trim(); // senza CAP
  if (KEYS.has(k)) return true;
  // sigla della provincia in fondo: "Monza (MB)", "Milano MI". Con una sigla di altre regioni ("Castro (LE)") il nome non combacia
  const m = /^(.+) ([a-z]{2})$/.exec(k);
  if (m && PROVINCE_LOMBARDIA.has(m[2])) k = m[1];
  if (KEYS.has(k) || k === "milan") return true; // "Milan": compilazione automatica dei telefoni in inglese
  // quartieri: "Milano Lambrate", "Milano 2" (ma Milano Marittima è in Romagna)
  return k.startsWith("milano ") && !k.startsWith("milano marittima");
}

export function outOfAreaMessage(city: string): string {
  const k = key(city);
  const near = k.length >= 4 ? COMUNI_LOMBARDIA.filter((c) => key(c).startsWith(k)).slice(0, 3) : [];
  return near.length
    ? `Scrivi il nome completo del comune, ad esempio ${near.join(", ")}.`
    : "Accettiamo richieste solo dalla Lombardia. Se sei in Lombardia, scrivi il nome completo del comune.";
}
