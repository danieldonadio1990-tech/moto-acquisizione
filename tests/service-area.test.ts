import assert from "node:assert/strict";
import { test } from "node:test";
import { COMUNI_LOMBARDIA } from "@/modules/leads/comuni-lombardia";
import { isLombardia } from "@/modules/leads/service-area";
import { contactStepSchema } from "@/modules/leads/validation";

const contact = (city: string) => ({
  firstName: "Mario", lastName: "Verdi", phone: "3331234567", email: "m@example.com", city, preferredContact: "phone", privacyConsent: true,
});

test("zona: tutti i 1.501 comuni lombardi sono accettati", () => {
  assert.equal(COMUNI_LOMBARDIA.length, 1501);
  for (const c of COMUNI_LOMBARDIA) assert.ok(isLombardia(c), c);
});

test("zona: accettati i modi comuni di scrivere il comune", () => {
  for (const c of [
    "milano", " MILANO ", "Milano (MI)", "Milano MI", "Milan", "20131 Milano", "Milano Lambrate", "Milano 2", "S. Donato Milanese",
    "Sesto S.Giovanni", "sant angelo lodigiano", "Monza (MB)", "Cantu", "Cantù", "Cassano d’Adda", "Gravedona",
  ])
    assert.ok(isLombardia(c), c);
});

test("zona: rifiutati i comuni fuori dalla Lombardia e i testi senza senso", () => {
  for (const c of ["Napoli", "Roma", "Palermo", "Catania", "Bari", "Torino", "Novara", "Piacenza", "Milano Marittima", "Castro (LE)", "Livo TN", "Italia", "MI", "x"])
    assert.ok(!isLombardia(c), c);
});

test("zona: il server usa lo stesso schema del modulo e spiega il motivo", () => {
  assert.ok(contactStepSchema.safeParse(contact("Legnano")).success);
  const r = contactStepSchema.safeParse(contact("Napoli"));
  assert.ok(!r.success);
  assert.match(r.error!.issues[0].message, /solo dalla Lombardia/);
  const near = contactStepSchema.safeParse(contact("San Donato"));
  assert.match(near.error!.issues[0].message, /San Donato Milanese/);
  assert.equal(contactStepSchema.safeParse(contact("")).error!.issues[0].message, "Campo obbligatorio");
});
