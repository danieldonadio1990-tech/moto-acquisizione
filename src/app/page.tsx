import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ResponsivePhoto, SitePhoto, hasPhoto } from "@/components/SitePhoto";
import { PhoneButton, WhatsAppButton } from "@/components/ContactButtons";
import { AdSlot } from "@/components/AdSlot";
import { StickyCta } from "@/components/StickyCta";
import { TrackedLink, TrackOnMount } from "@/components/Track";
import { ProcessDeal, ProcessProposal, ProcessTell } from "@/components/ProcessIcons";
import { ADVANTAGE_ICONS } from "@/components/AdvantageIcons";
import { BrandSymbol } from "@/components/brand/BrandSymbol";
import { btnPrimary } from "@/components/buttons";
import { contactLinks } from "@/config/business";
import { BRAND_PAGES } from "@/config/seo-pages";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import { ADVANTAGES, AREA, FAQ, HERO, RESPONSE_TIME, STEPS, TRANSPARENCY, WHO_BUYS } from "@/config/home-content";

const PROCESS_ICONS = [ProcessTell, ProcessProposal, ProcessDeal];

export default function Home() {
  const transparency = TRANSPARENCY.filter((t): t is { q: string; answer: string } => t.answer !== null);
  const motoPhotos = hasPhoto("moto_1") || hasPhoto("moto_2");
  const heroPhoto = hasPhoto("hero") || hasPhoto("hero_mobile");
  const rail = (["moto_1", "moto_2", "dettaglio"] as const).filter(hasPhoto);
  return (
    <>
      <TrackOnMount event="landing_view" />
      <SiteHeader />

      <main>
        {/* 1 · HERO. Desktop: testo e CTA a sinistra, grande fotografia della moto a destra (senza foto: pannello grafite con il simbolo
            del marchio e tre fatti confermati, stessa cornice, così il layout non cambia quando arriva la foto).
            Smartphone: fotografia in alto, alta quanto resta dello schermo dopo il testo, così il pulsante cade nella prima schermata;
            ordine del testo: titolo, pulsante, indicazioni, poi sottotitolo. Senza foto resta solo il testo. */}
        <section className="bg-night">
          <div className="mx-auto grid w-full max-w-6xl md:grid-cols-[1fr_1.05fr] md:items-center md:gap-12 md:px-6 md:py-14 lg:gap-16 lg:px-8 lg:py-16">
            <figure className="order-first min-w-0 md:order-last">
              {heroPhoto ? (
                <div className="h-[clamp(240px,calc(100svh-64px-310px),500px)] w-full overflow-hidden rounded-b-3xl md:h-auto md:aspect-[4/3] md:rounded-3xl">
                  <ResponsivePhoto mobile="hero_mobile" desktop="hero" priority />
                </div>
              ) : (
                <div
                  className="relative hidden aspect-[4/3] w-full overflow-hidden rounded-3xl bg-void text-fg md:block"
                  role="group"
                  aria-label="Compriamo Moto in breve"
                >
                  <BrandSymbol tone="dark" className="absolute left-1/2 top-[44%] h-auto w-[62%] -translate-x-1/2 -translate-y-1/2" />
                  <ul className="absolute inset-x-0 bottom-0 grid grid-cols-3 border-t border-fg/20 text-center">
                    {["Acquisto diretto", `Risposta ${RESPONSE_TIME}`, AREA].map((t) => (
                      <li key={t} className="label px-2 py-4 text-[0.7rem] text-fg/90 [&:not(:first-child)]:border-l [&:not(:first-child)]:border-fg/20">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </figure>

            <div className="flex min-w-0 flex-col px-4 pb-8 pt-4 sm:px-6 md:px-0 md:py-0">
              <p className="label order-1 text-mute md:hidden">Acquisto diretto di moto usate</p>
              <p className="label order-1 hidden text-mute md:block">{HERO.label}</p>
              <h1 className="display order-2 mt-2 text-balance text-[clamp(3rem,13.5vw,6rem)] font-black leading-[0.92] md:mt-4 md:text-[clamp(3.6rem,6vw,6rem)]">
                {HERO.title}
              </h1>
              <p className="order-4 mt-4 max-w-[46ch] text-lg leading-relaxed text-fg-soft md:order-3 md:mt-5">{HERO.subtitle}</p>
              <div id="hero-cta" className="order-3 mt-4 md:order-4 md:mt-7 md:max-w-sm">
                <TrackedLink href="/valuta" event="cta_click" label="hero" className={`${btnPrimary} w-full justify-between`}>
                  <span>{HERO.cta}</span>
                  <span aria-hidden="true">→</span>
                </TrackedLink>
                {/* smartphone: due indicazioni ben leggibili; da tablet la riga unica */}
                <ul className="mt-3 flex flex-wrap gap-2 md:hidden">
                  <li className="rounded-full bg-void px-3.5 py-1.5 text-sm font-bold text-fg">Risposta entro {RESPONSE_TIME}</li>
                  <li className="rounded-full bg-card px-3.5 py-1.5 text-sm font-bold text-fg ring-1 ring-edge">{AREA}</li>
                </ul>
                <p className="label mt-3 hidden text-[0.7rem] text-mute md:block">{HERO.note}</p>
              </div>
            </div>
          </div>
        </section>

        {/* 2 · CHI ACQUISTA: fondo scuro per cambiare ritmo; due fotografie di moto se presenti */}
        <section className="on-dark bg-void text-fg">
          <div className={`mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:gap-14 md:py-20 lg:px-8 ${motoPhotos ? "md:grid-cols-[1fr_1fr]" : ""}`}>
            <div>
              <p className="label text-fg/70">{WHO_BUYS.label}</p>
              <h2 className="display mt-2 text-4xl sm:text-5xl md:text-7xl">{WHO_BUYS.title}</h2>
              <p className={`mt-5 text-lg leading-relaxed text-fg/85 md:text-xl ${motoPhotos ? "max-w-[52ch]" : "max-w-[62ch]"}`}>{WHO_BUYS.body}</p>
            </div>
            {motoPhotos && (
              <div className="hidden grid-cols-2 gap-3 md:grid">
                {(["moto_1", "moto_2"] as const).map((id) =>
                  hasPhoto(id) ? (
                    <div key={id} className="aspect-[4/5] overflow-hidden rounded-3xl">
                      <SitePhoto id={id} sizes="(min-width: 1024px) 280px, 40vw" />
                    </div>
                  ) : null,
                )}
              </div>
            )}
          </div>
          {/* smartphone: fotografie verticali a scorrimento orizzontale con aggancio, una e mezza per schermo */}
          {rail.length > 0 && (
            <div className="md:hidden">
              <ul
                tabIndex={0}
                aria-label="Fotografie"
                className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {rail.map((id) => (
                  <li key={id} className="aspect-[4/5] w-[78%] shrink-0 snap-center overflow-hidden rounded-3xl">
                    <SitePhoto id={id} sizes="78vw" />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* 3 · VANTAGGI. Smartphone: schede a due colonne con icona (l'ultima a tutta larghezza); da tablet l'elenco numerato. */}
        <section id="vantaggi" className="scroll-mt-20 bg-night">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:gap-14 md:py-20 lg:px-8">
            <div>
              <p className="label text-mute">Vendita diretta</p>
              <h2 className="display mt-2 text-4xl sm:text-5xl md:text-6xl">Vendere direttamente a chi acquista.</h2>
              {hasPhoto("dettaglio") && (
                <div className="mt-6 hidden aspect-[4/5] max-w-xs overflow-hidden rounded-3xl md:block">
                  <SitePhoto id="dettaglio" sizes="320px" />
                </div>
              )}
            </div>

            <ul className="grid grid-cols-2 gap-3 md:hidden">
              {ADVANTAGES.map((a, i) => {
                const Icon = ADVANTAGE_ICONS[i];
                return (
                  <li
                    key={a.title}
                    className={`flex flex-col gap-3 rounded-2xl bg-card p-4 ring-1 ring-edge ${i === ADVANTAGES.length - 1 && ADVANTAGES.length % 2 === 1 ? "col-span-2" : ""}`}
                  >
                    <Icon className="h-9 w-9 text-fg" />
                    <h3 className="text-base font-bold leading-snug">{a.title}</h3>
                    <p className="text-[0.95rem] leading-snug text-fg-soft">{a.body}</p>
                  </li>
                );
              })}
            </ul>

            <ul className="hidden border-t-2 border-fg md:block">
              {ADVANTAGES.map((a, i) => (
                <li key={a.title} className="grid grid-cols-[auto_1fr] gap-x-4 border-b border-edge py-4">
                  <span className="label pt-1 text-mute">0{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-bold">{a.title}</h3>
                    <p className="mt-0.5 leading-relaxed text-fg-soft">{a.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4 · COME FUNZIONA */}
        <section id="come-funziona" className="scroll-mt-20 bg-card">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
            <p className="label text-mute">Come funziona</p>
            <h2 className="display mt-2 text-4xl sm:text-5xl md:text-6xl">Tre passaggi, un solo acquirente.</h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-3 md:gap-8">
              {STEPS.map((s, i) => {
                const Icon = PROCESS_ICONS[i];
                return (
                  <li key={s.title} className="border-t-2 border-fg pt-4">
                    <div className="flex items-center justify-between">
                      <span className="label text-mute">0{i + 1}</span>
                      <Icon className="h-14 w-14 text-fg" />
                    </div>
                    <h3 className="display mt-3 text-2xl sm:text-3xl">{s.title}</h3>
                    <p className="mt-2 max-w-[44ch] leading-relaxed text-fg-soft">{s.body}</p>
                  </li>
                );
              })}
            </ol>
            <div id="process-cta" className="mt-10 max-w-sm">
              <TrackedLink href="/valuta" event="cta_click" label="come-funziona" className={`${btnPrimary} w-full justify-between`}>
                <span>{HERO.cta}</span>
                <span aria-hidden="true">→</span>
              </TrackedLink>
            </div>
          </div>
        </section>

        {/* 5 · TRASPARENZA: solo informazioni confermate (src/config/home-content.ts → TRANSPARENCY) */}
        {transparency.length > 0 && (
          <section id="trasparenza" className="scroll-mt-20 bg-night">
            <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[0.9fr_1.1fr] md:gap-14 md:py-20 lg:px-8">
              <div>
                <p className="label text-mute">Trasparenza</p>
                <h2 className="display mt-2 text-4xl sm:text-5xl md:text-6xl">Prima di accettare.</h2>
                {hasPhoto("consegna") && (
                  <div className="mt-6 aspect-[4/3] overflow-hidden rounded-3xl sm:max-w-md">
                    <SitePhoto id="consegna" sizes="(min-width: 640px) 448px, 100vw" />
                  </div>
                )}
              </div>
              <dl className="border-t-2 border-fg">
                {transparency.map((t) => (
                  <div key={t.q} className="border-b border-edge py-4">
                    <dt className="font-bold">{t.q}</dt>
                    <dd className="mt-1 max-w-[56ch] leading-relaxed text-fg-soft">{t.answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        <FaqJsonLd />
        {/* 6 · FAQ */}
        <section id="domande" className="scroll-mt-20 bg-card">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
            <p className="label text-mute">Domande</p>
            <h2 className="display mt-2 text-4xl sm:text-5xl md:text-6xl">Prima di scriverci.</h2>
            <div className="mt-8 max-w-3xl border-t-2 border-fg">
              {FAQ.map((f) => (
                <details key={f.q} className="group border-b border-edge">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden className="shrink-0 font-sans text-2xl leading-none transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none">
                      +
                    </span>
                  </summary>
                  <p className="max-w-[62ch] pb-5 leading-relaxed text-fg-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 6b · MARCHE: link interni alle pagine per marca */}
        <section className="bg-night" aria-labelledby="marche-titolo">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
            <h2 id="marche-titolo" className="display text-3xl sm:text-4xl">
              Vendi la tua moto a Milano, di qualsiasi marca.
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {BRAND_PAGES.map((b) => (
                <li key={b.slug}>
                  <Link href={`/vendi-moto-milano/${b.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-outline px-4 text-sm font-bold hover:border-fg">
                    Vendi {b.brand}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* spazio per partner: spento, non produce nulla (src/config/ads.ts) */}
        <AdSlot id="home-dopo-faq" />

        {/* 7 · CTA FINALE */}
        <section className="on-dark bg-void text-fg">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-7 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between md:py-16 lg:px-8">
            <p className="display max-w-[14ch] text-5xl sm:text-6xl">Hai una moto da vendere?</p>
            <div id="final-cta" className="w-full md:w-auto md:min-w-[22rem]">
              <TrackedLink href="/valuta" event="cta_click" label="footer" className={`${btnPrimary} w-full justify-between`}>
                <span>{HERO.cta}</span>
                <span aria-hidden="true">→</span>
              </TrackedLink>
              <p className="label mt-3 text-[0.7rem] text-fg/80">{HERO.note}</p>
              {(contactLinks().whatsapp || contactLinks().phone) && (
                <div className="mt-6 border-t border-fg/20 pt-5">
                  <p className="mb-3 text-sm font-bold text-fg/85">Preferisci parlare con noi?</p>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <WhatsAppButton from="home-finale" />
                    <PhoneButton tone="dark" showNumber />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <StickyCta watchId="hero-cta" hideId="final-cta" />
    </>
  );
}
