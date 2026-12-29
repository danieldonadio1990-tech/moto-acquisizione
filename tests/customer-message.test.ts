import { test } from "node:test";
import assert from "node:assert/strict";
import { customerMailto, customerMessage, MESSAGE_KINDS, messageFor } from "@/modules/admin/customer-message";

const base = { firstName: "Marco", code: "AB12CD", motoName: "Honda SH 125" };

test("messaggio al cliente: saluto, richiesta, offerta da confermare, appuntamento, bonifico al passaggio", () => {
  const m = customerMessage({ ...base, offerAmount: 2450 });
  assert.match(m, /^Ciao Marco, ti contattiamo in merito alla richiesta AB12CD \(Honda SH 125\)/);
  assert.match(m, /la nostra offerta è di 2\.450 €/);
  assert.match(m, /dopo la verifica della moto dal vivo/);
  assert.match(m, /primo appuntamento/);
  assert.match(m, /bonifico al momento del passaggio di proprietà/);
  assert.doesNotMatch(m, /gratis|subito|immediat|garant/i);
});

test("senza offerta registrata: nessun importo inventato né segnaposto", () => {
  const m = customerMessage({ ...base, offerAmount: null });
  assert.doesNotMatch(m, /€|\[|\]/);
  assert.match(m, /ti comunichiamo a breve la nostra offerta/);
});

test("mailto: oggetto e testo precompilati e codificati", () => {
  const u = customerMailto("a@b.it", { ...base, offerAmount: 1000 });
  assert.match(u, /^mailto:a@b\.it\?subject=La%20tua%20richiesta%20AB12CD/);
  assert.match(decodeURIComponent(u.split("&body=")[1]), /1\.000 €[\s\S]*A presto,\nCompriamo Moto$/);
});

test("rifiuto unico: elenca i motivi in generale, senza indicare quello del caso né giudicare la moto", () => {
  const m = messageFor("decline", base);
  assert.match(m, /^Ciao Marco, ti scriviamo in merito alla richiesta AB12CD \(Honda SH 125\)/);
  assert.match(m, /non siamo in grado di formulare un'offerta/);
  assert.match(m, /tra cui la zona in cui operiamo \(Milano e provincia\), il valore di mercato, le condizioni, l'anno e i chilometri/);
  assert.doesNotMatch(m, /non ha valore|vale poco|fuori dalla zona|€|gratis|garant|\[|\]/i);
  assert.match(m, /Grazie e buona giornata\./);
});

test("due messaggi scelti dal back office; l'email usa quello scelto", () => {
  assert.deepEqual(MESSAGE_KINDS.map((k) => k.id), ["offer", "decline"]);
  const u = customerMailto("a@b.it", base, "decline");
  assert.match(decodeURIComponent(u.split("&body=")[1]), /non siamo in grado[\s\S]*A presto,\nCompriamo Moto$/);
  assert.equal(messageFor("offer", { ...base, offerAmount: 500 }), customerMessage({ ...base, offerAmount: 500 }));
});
