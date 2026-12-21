import "server-only";
import { and, eq, lt, ne, or, isNotNull } from "drizzle-orm";
import { getDb } from "@/db/client";
import { leads, marketingConsentEvidence } from "@/db/schema";
import { logError } from "@/lib/log";
import { eraseLead } from "./erasure";

import { CONSENT_EVIDENCE_RETENTION_YEARS, LEAD_RETENTION_MONTHS, PURCHASED_RETENTION_YEARS } from "./retention-periods";

export { CONSENT_EVIDENCE_RETENTION_YEARS, LEAD_RETENTION_MONTHS, PURCHASED_RETENTION_YEARS };

export type RetentionResult = { leadsFound: number; leadsErased: number; failed: number; evidenceDeleted: number };

const monthsAgo = (n: number, now: Date) => {
  const d = new Date(now);
  d.setUTCMonth(d.getUTCMonth() - n);
  return d;
};

/**
 * Cancella le richieste e le prove del consenso che hanno superato i periodi sopra. Le richieste passano da `eraseLead` (stessa
 * procedura della cancellazione su richiesta: file, foto, offerte, eventi; il registro dei consensi si riduce alla prova minima).
 * Idempotente e senza eccezioni: un errore su una richiesta viene registrato e riprovato al giro successivo.
 */
export async function purgeExpiredRecords(now: Date = new Date()): Promise<RetentionResult> {
  const db = await getDb();
  const leadCutoff = monthsAgo(LEAD_RETENTION_MONTHS, now);
  const purchasedCutoff = monthsAgo(PURCHASED_RETENTION_YEARS * 12, now);
  const evidenceCutoff = monthsAgo(CONSENT_EVIDENCE_RETENTION_YEARS * 12, now);

  const expired = await db
    .select({ id: leads.id })
    .from(leads)
    .where(
      or(
        and(ne(leads.status, "purchased"), lt(leads.updatedAt, leadCutoff)),
        and(eq(leads.status, "purchased"), isNotNull(leads.purchasedAt), lt(leads.purchasedAt, purchasedCutoff)),
      ),
    );

  let leadsErased = 0;
  let failed = 0;
  for (const l of expired) {
    try {
      await eraseLead(l.id);
      leadsErased++;
    } catch (err) {
      logError("privacy:scadenza:lead", err);
      failed++;
    }
  }

  // le prove si cancellano DOPO le richieste: quelle appena ridotte hanno archivedAt = adesso e restano altri 5 anni
  let evidenceDeleted = 0;
  try {
    const gone = await db
      .delete(marketingConsentEvidence)
      .where(lt(marketingConsentEvidence.archivedAt, evidenceCutoff))
      .returning({ id: marketingConsentEvidence.id });
    evidenceDeleted = gone.length;
  } catch (err) {
    logError("privacy:scadenza:prove", err);
    failed++;
  }

  return { leadsFound: expired.length, leadsErased, failed, evidenceDeleted };
}
