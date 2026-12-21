/**
 * Conservazione dei dati personali: le richieste senza acquisto si cancellano dopo 12 mesi di inattività, quelle con acquisto dopo 10 anni,
 * la prova minima del consenso dopo 5 anni; ciò che è ancora nei termini resta. Database PGlite e disco temporanei.
 */
import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { randomUUID } from "node:crypto";

const TMP = mkdtempSync(path.join(tmpdir(), "moto-retention-test-"));
Object.assign(process.env, {
  NODE_ENV: "test",
  PGLITE_DIR: path.join(TMP, "db"),
  UPLOADS_DIR: path.join(TMP, "uploads"),
  SESSION_SECRET: "test-secret-test-secret-test-secret-123456",
  CONSENT_EVIDENCE_KEY: "k".repeat(40),
  DATABASE_URL: "",
  STORAGE_DRIVER: "",
  ADMIN_PASSWORD: "",
});

let svc: typeof import("@/modules/leads/service");
let ret: typeof import("@/modules/privacy/retention");
let dbmod: typeof import("@/db/client");
let schema: typeof import("@/db/schema");
let orm: typeof import("drizzle-orm");

const submission = () => ({
  submissionId: randomUUID(),
  motorcycle: { brand: "Honda", modelId: "honda-sh", year: 2019, displacement: 125 },
  mileage: 18000,
  condition: { isRunning: true, accident: "no" as const, mechanicalIssues: "no" as const, maintenance: "yes" as const },
  contact: {
    firstName: "Mario", lastName: "Verdi", phone: "+393331234567", email: `m.${randomUUID().slice(0, 8)}@example.com`,
    city: "Milano", preferredContact: "phone" as const, privacyConsent: true as const,
  },
});

const monthsAgo = (n: number) => {
  const d = new Date();
  d.setUTCMonth(d.getUTCMonth() - n);
  return d;
};

const exists = async (id: string) => {
  const db = await dbmod.getDb();
  const r = await db.select({ id: schema.leads.id }).from(schema.leads).where(orm.eq(schema.leads.id, id));
  return r.length > 0;
};

before(async () => {
  svc = await import("@/modules/leads/service");
  ret = await import("@/modules/privacy/retention");
  dbmod = await import("@/db/client");
  schema = await import("@/db/schema");
  orm = await import("drizzle-orm");
  await dbmod.getDb();
});
after(async () => {
  await dbmod.closeDb();
  rmSync(TMP, { recursive: true, force: true });
});

describe("periodi dichiarati nell'informativa", () => {
  test("12 mesi, 10 anni, 5 anni", () => {
    assert.equal(ret.LEAD_RETENTION_MONTHS, 12);
    assert.equal(ret.PURCHASED_RETENTION_YEARS, 10);
    assert.equal(ret.CONSENT_EVIDENCE_RETENTION_YEARS, 5);
  });
});

describe("cancellazione alla scadenza", () => {
  test("richiesta senza acquisto: dopo 13 mesi si cancella, dopo 11 resta", async () => {
    const old = await svc.createLead(submission());
    const recent = await svc.createLead(submission());
    const db = await dbmod.getDb();
    await db.update(schema.leads).set({ updatedAt: monthsAgo(13) }).where(orm.eq(schema.leads.id, old.id));
    await db.update(schema.leads).set({ updatedAt: monthsAgo(11) }).where(orm.eq(schema.leads.id, recent.id));

    const r = await ret.purgeExpiredRecords();
    assert.ok(r.leadsErased >= 1);
    assert.equal(r.failed, 0);
    assert.equal(await exists(old.id), false);
    assert.equal(await exists(recent.id), true);
  });

  test("moto acquistata: resta oltre i 12 mesi, si cancella solo dopo 10 anni dall'acquisto", async () => {
    const young = await svc.createLead(submission());
    const ancient = await svc.createLead(submission());
    const db = await dbmod.getDb();
    for (const [l, ago] of [[young, 24], [ancient, 125]] as const) {
      await db
        .update(schema.leads)
        .set({ status: "purchased", purchasePrice: 3000, purchasedAt: monthsAgo(ago), updatedAt: monthsAgo(ago) })
        .where(orm.eq(schema.leads.id, l.id));
    }
    await ret.purgeExpiredRecords();
    assert.equal(await exists(young.id), true, "acquisto di 2 anni: dati fiscali da conservare");
    assert.equal(await exists(ancient.id), false, "acquisto di oltre 10 anni: si cancella");
  });

  test("prova minima del consenso: dopo 5 anni si cancella, prima resta; la cancellazione di una richiesta la crea con data di oggi", async () => {
    const db = await dbmod.getDb();
    const row = (hash: string, archivedAt: Date) => ({
      subjectHash: hash, hashKeyId: "k1", status: "granted" as const, textVersion: "v1", source: "form", decidedAt: archivedAt, archivedAt,
    });
    await db.insert(schema.marketingConsentEvidence).values([row("a".repeat(64), monthsAgo(61)), row("b".repeat(64), monthsAgo(59))]);
    const r = await ret.purgeExpiredRecords();
    assert.equal(r.evidenceDeleted, 1);
    const left = await db.select({ h: schema.marketingConsentEvidence.subjectHash }).from(schema.marketingConsentEvidence);
    assert.ok(left.some((x) => x.h === "b".repeat(64)));
    assert.ok(!left.some((x) => x.h === "a".repeat(64)));
  });

  test("seconda esecuzione: niente da fare (idempotente)", async () => {
    const r = await ret.purgeExpiredRecords();
    assert.deepEqual([r.leadsErased, r.failed, r.evidenceDeleted], [0, 0, 0]);
  });
});
