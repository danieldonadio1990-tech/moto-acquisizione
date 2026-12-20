/**
 * scripts/backup/check-permissions.sql: quando trova un problema deve ELENCARLO e uscire con errore, non rompersi.
 * Regressione: `problems := problems || '<testo>'` senza ::text dava «malformed array literal» al posto dell'elenco.
 * Prova su PGlite (un database temporaneo in memoria): il suo ruolo è superuser, quindi il controllo deve trovare problemi.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

test("un ruolo con privilegi eccessivi: errore che elenca i problemi, non «malformed array literal»", async () => {
  const sql = readFileSync("scripts/backup/check-permissions.sql", "utf8");
  const db = new PGlite();
  try {
    await db.exec("create schema drizzle; create table public.t(a int); create table drizzle.m(a int);");
    await assert.rejects(
      () => db.exec(sql),
      (e: Error) => {
        assert.doesNotMatch(e.message, /malformed array literal/);
        assert.match(e.message, /Permessi di backup_reader NON corretti/);
        assert.match(e.message, /privilegi di amministrazione/);
        return true;
      },
    );
  } finally {
    await db.close();
  }
});

test("ogni problema aggiunto all'elenco forza il tipo testo", () => {
  const sql = readFileSync("scripts/backup/check-permissions.sql", "utf8");
  for (const m of sql.matchAll(/problems := problems \|\| ('[^']*'|format\([^;]*\))\s*(::text)?;/g)) {
    if (m[1].startsWith("'")) assert.ok(m[2], `manca ::text su ${m[1].slice(0, 40)}`);
  }
});
