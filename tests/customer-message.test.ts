import { test } from "node:test";
import assert from "node:assert/strict";
import { customerMailto, customerMessage } from "@/modules/admin/customer-message";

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
