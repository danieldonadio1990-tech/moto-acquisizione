"use client";
import { useEffect, useRef } from "react";
import { listBrands, listModels, getModel, maxYear, MIN_YEAR, OTHER_MODEL_ID } from "@/modules/catalog";
import { AREA } from "@/config/home-content";
import { IconPin } from "@/components/Icons";
import { Choices, SelectField, StepTitle, TextField } from "../ui";
import { OTHER_BRAND, type FunnelState } from "../state";

/** Valore della voce finale "Altro" tra le marche */
const OTHER_CHOICE = "__other";

type Moto = FunnelState["moto"];

export function MotoStep({
  moto,
  onChange,
  errors,
}: {
  moto: Moto;
  onChange: (patch: Partial<Moto>) => void;
  errors: Record<string, string>;
}) {
  const brands = listBrands();
  const isFreeBrand = moto.brand === OTHER_BRAND;
  const brandChoice = isFreeBrand ? OTHER_CHOICE : moto.brand;
  const models = moto.brand && !isFreeBrand ? listModels(moto.brand) : [];
  const catalogModel = getModel(moto.modelId);
  const years = Array.from({ length: maxYear() - MIN_YEAR + 1 }, (_, i) => maxYear() - i);

  // Le scelte a pulsanti non portano il campo al centro dello schermo (lo fanno solo i campi di testo): dopo una scelta il blocco
  // che si apre sotto sarebbe fuori dallo schermo, dietro la barra «Continua», e sembrerebbe che non succeda nulla.
  // Quindi, solo dopo un tocco dell'utente (non quando si riprendono i dati salvati), si fa scorrere la pagina fino al blocco nuovo.
  const interacted = useRef(false);
  const brandBlockRef = useRef<HTMLDivElement>(null); // «Scrivi la marca» oppure «Modello»
  const otherModelRef = useRef<HTMLDivElement>(null); // «Scrivi il modello»
  const detailsRef = useRef<HTMLDivElement>(null); // cilindrata, anno, versione
  const reveal = (el: HTMLElement | null) => el?.scrollIntoView({ block: "start", behavior: "smooth" });
  // se cambiano insieme marca e modello («Altro» o marca senza modelli in catalogo) vale solo lo scorrimento della marca
  const brandJustChanged = useRef(false);
  useEffect(() => {
    if (interacted.current && moto.brand) {
      brandJustChanged.current = true;
      reveal(brandBlockRef.current ?? otherModelRef.current ?? detailsRef.current);
    }
  }, [moto.brand]);
  useEffect(() => {
    if (interacted.current && moto.modelId && !brandJustChanged.current) reveal(otherModelRef.current ?? detailsRef.current);
  }, [moto.modelId]);
  useEffect(() => {
    brandJustChanged.current = false; // dichiarato per ultimo: si azzera a ogni render, dopo i due effetti sopra
  });

  // "Altro" o marca senza modelli in catalogo: marca/modello si scrivono a mano, senza dover scegliere un modello inesistente
  const setBrand = (brand: string) => {
    interacted.current = true;
    onChange({
      brand,
      modelId: brand === OTHER_BRAND || listModels(brand).length === 0 ? OTHER_MODEL_ID : "",
      modelOther: "",
      displacement: "",
    });
  };

  return (
    <>
      <StepTitle sub="Stai scrivendo direttamente a Compriamo Moto, che acquista la moto: la richiesta non passa da intermediari.">Che moto hai?</StepTitle>
      {/* la zona si legge subito, prima di compilare */}
      <p className="-mt-2 mb-6 flex items-start gap-2.5 rounded-xl border-2 border-plate px-3.5 py-2.5 leading-snug">
        <IconPin className="mt-0.5 h-5 w-5 shrink-0 text-plate" />
        <span>
          <strong className="text-plate">Acquistiamo solo a {AREA}.</strong> Se la moto è altrove non possiamo valutarla.
        </span>
      </p>
      <div className="space-y-8">
        <Choices
          legend="Marca"
          name="brand"
          columns={2}
          compact
          value={brandChoice}
          options={[...brands.map((b) => ({ value: b, label: b })), { value: OTHER_CHOICE, label: "Altro" }]}
          onChange={(v) => setBrand(v === OTHER_CHOICE ? OTHER_BRAND : v)}
          error={!moto.brand ? errors.brand : undefined}
        />

        {isFreeBrand && (
          <div ref={brandBlockRef} className="step-in scroll-mt-28">
            <TextField
              label="Scrivi la marca"
              value={moto.brandOther}
              onChange={(e) => onChange({ brandOther: e.target.value })}
              error={errors.brandOther}
              autoComplete="off"
            />
          </div>
        )}

        {moto.brand && !isFreeBrand && models.length > 0 && (
          <div ref={brandBlockRef} className="step-in scroll-mt-28">
            {models.length > 8 ? (
              // tanti modelli: elenco a tendina, più comodo da smartphone di una griglia lunga
              <SelectField
                label="Modello"
                value={moto.modelId}
                onChange={(e) => {
                  interacted.current = true;
                  onChange({ modelId: e.target.value, displacement: "" });
                }}
                error={errors.modelId}
              >
                <option value="" disabled>
                  Scegli il modello
                </option>
                {models.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
                <option value={OTHER_MODEL_ID}>Altro</option>
              </SelectField>
            ) : (
              <Choices
                legend="Modello"
                name="model"
                columns={models.length + 1 > 4 ? 3 : 2}
                value={moto.modelId}
                options={[...models.map((m) => ({ value: m.id, label: m.name })), { value: OTHER_MODEL_ID, label: "Altro" }]}
                onChange={(v) => {
                  interacted.current = true;
                  onChange({ modelId: v, displacement: "" });
                }}
                error={errors.modelId}
              />
            )}
          </div>
        )}

        {moto.modelId === OTHER_MODEL_ID && (
          <div ref={otherModelRef} className="step-in scroll-mt-28">
            <TextField
              label="Scrivi il modello"
              hint={moto.brand === "Piaggio" ? "Per una Vespa scrivi il nome completo, es. Vespa Primavera" : undefined}
              value={moto.modelOther}
              onChange={(e) => onChange({ modelOther: e.target.value })}
              error={errors.modelOther}
              autoComplete="off"
            />
          </div>
        )}

        {moto.modelId && (
          <div ref={detailsRef} className="step-in scroll-mt-28 space-y-8">
            {catalogModel && catalogModel.displacements.length > 1 ? (
              <Choices
                legend="Cilindrata"
                name="displacement"
                columns={catalogModel.displacements.length === 2 ? 2 : catalogModel.displacements.length >= 4 ? 4 : 3}
                value={moto.displacement}
                options={catalogModel.displacements.map((d) => ({ value: String(d), label: `${d} cc` }))}
                onChange={(v) => onChange({ displacement: v })}
                error={errors.displacement}
              />
            ) : !catalogModel ? (
              <TextField
                label="Cilindrata (cc)"
                inputMode="numeric"
                placeholder="es. 650"
                value={moto.displacement}
                onChange={(e) => onChange({ displacement: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                error={errors.displacement}
              />
            ) : null}

            <SelectField
              label="Anno di immatricolazione"
              value={moto.year}
              onChange={(e) => onChange({ year: e.target.value })}
              error={errors.year}
            >
              <option value="" disabled>
                Scegli l&apos;anno
              </option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </SelectField>

            <TextField
              label="Versione"
              hint="Facoltativa, se la conosci (es. ABS, Sport)"
              value={moto.version}
              onChange={(e) => onChange({ version: e.target.value })}
              autoComplete="off"
            />
          </div>
        )}
      </div>
    </>
  );
}

/** Dati moto → payload API (marca risolta, cilindrata unica auto-compilata). */
export function motoPayload(moto: Moto) {
  const model = getModel(moto.modelId);
  const displacement =
    moto.displacement || (model && model.displacements.length === 1 ? String(model.displacements[0]) : "");
  return {
    brand: moto.brand === OTHER_BRAND ? moto.brandOther.trim() : moto.brand,
    modelId: moto.modelId,
    modelOther: moto.modelOther.trim() || undefined,
    version: moto.version.trim() || undefined,
    year: moto.year,
    displacement: displacement || undefined,
  };
}
