import { test } from "node:test";
import assert from "node:assert/strict";
import { MAIN_BRANDS } from "@/modules/catalog";
import { BRAND_PAGES, brandFromSlug, brandModels } from "@/config/seo-pages";
import sitemap from "@/app/sitemap";
import { GET as llms } from "@/app/llms.txt/route";

test("una pagina per ciascuna marca principale, con modelli reali del catalogo", () => {
  assert.equal(BRAND_PAGES.length, MAIN_BRANDS.length);
  for (const b of BRAND_PAGES) {
    assert.equal(brandFromSlug(b.slug), b.brand);
    assert.ok(brandModels(b.brand).length > 0, `${b.brand} senza modelli`);
  }
  assert.equal(brandFromSlug("inesistente"), null);
});

test("sitemap: hub e pagine per marca incluse", () => {
  const urls = sitemap().map((s) => s.url);
  assert.ok(urls.some((u) => u.endsWith("/vendi-moto-milano")));
  for (const b of BRAND_PAGES) assert.ok(urls.some((u) => u.endsWith(`/vendi-moto-milano/${b.slug}`)), b.slug);
});

test("llms.txt: solo fatti confermati, nessuna promessa non confermata", async () => {
  const t = await llms().text();
  assert.match(t, /^# Compriamo Moto/);
  assert.match(t, /solo Milano e provincia/);
  assert.match(t, /entro 24-48 ore/);
  assert.match(t, /bonifico bancario al momento del passaggio di proprietà/);
  assert.doesNotMatch(t, /gratis|gratuit|garantit[oa] |recension|\d+ ?€/i);
});
