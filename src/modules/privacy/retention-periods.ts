/**
 * Periodi di conservazione dichiarati nell'informativa privacy (src/app/privacy/page.tsx) e applicati da src/modules/privacy/retention.ts.
 * Cambiarli qui cambia sia il testo pubblico sia la cancellazione automatica.
 *  - richiesta senza acquisto: mesi dall'ultima attività sulla richiesta;
 *  - moto acquistata: anni dalla data d'acquisto (scritture e documenti contabili, art. 2220 c.c.);
 *  - prova minima del consenso marketing: anni dalla registrazione (tempo per far valere o difendere un diritto).
 */
export const LEAD_RETENTION_MONTHS = 12;
export const PURCHASED_RETENTION_YEARS = 10;
export const CONSENT_EVIDENCE_RETENTION_YEARS = 5;
