import { MAIN_BRANDS, listModels } from "@/modules/catalog";
import { BRAND } from "./business";

/** Pagine per marca (/vendi-moto-milano/honda…): una per ciascuna delle marche principali del modulo. */
export const brandSlug = (brand: string) => brand.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const BRAND_PAGES = MAIN_BRANDS.map((brand) => ({ brand, slug: brandSlug(brand) }));

export const brandFromSlug = (slug: string) => BRAND_PAGES.find((b) => b.slug === slug)?.brand ?? null;

/** Modelli del catalogo della marca con le cilindrate selezionabili nel modulo (dato reale: src/modules/catalog/data.ts). */
export const brandModels = (brand: string) => listModels(brand).map((m) => ({ name: m.name, displacements: m.displacements }));

export const brandTitle = (brand: string) => `Vendi la tua ${brand} a Milano`;
export const brandDescription = (brand: string) =>
  `${BRAND.name} acquista ${brand} usate direttamente dai proprietari a ${BRAND.area}. Compili la scheda e ti ricontattiamo entro 24-48 ore con una proposta d'acquisto.`;
