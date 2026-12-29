import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { requireAdmin } from "@/modules/admin/auth";
import { getLeadDetail } from "@/modules/leads/service";
import { STATUS_LABELS } from "@/modules/leads/statuses";
import { PRIORITY_LABELS } from "@/modules/buybox/match";
import { BRAND, whatsappLink } from "@/config/business";
import { customerMailto, MESSAGE_KINDS, messageFor } from "@/modules/admin/customer-message";
import { canOfferManualRetry, emailNotificationsConfigured, MAX_ATTEMPTS, recentManualRetries } from "@/modules/notifications/new-lead";
import { describeNotification } from "@/modules/notifications/status";
import { notificationSenderInfo } from "@/modules/notifications/config";
import {
  CONTACT_LABELS,
  formatDate,
  formatDateTime,
  formatEur,
  formatKm,
  StatusBadge,
  TRI_LABELS,
} from "@/modules/admin/ui/format";
import { ValuationPanel } from "@/modules/admin/ui/ValuationPanel";
import { AppraisalPanel } from "@/modules/admin/ui/AppraisalPanel";
import {
  NotesForm,
  OfferForm,
  OfferOutcomeButtons,
  PurchaseForm,
  RetryNotificationForm,
  StatusForm,
  UndoPurchaseButton,
} from "@/modules/admin/ui/LeadForms";

const MANUAL_OUTCOME: Record<string, string> = {
  sent: "inviata",
  failed: "non riuscita",
  not_claimed: "già inviata o in corso",
  disabled: "notifiche non configurate",
};

export default function LeadPage({ params }: PageProps<"/admin/lead/[id]">) {
  return (
    <Suspense fallback={<p className="text-concrete">Carico la richiesta…</p>}>
      <LeadView params={params} />
    </Suspense>
  );
}

const OFFER_STATUS = {
  proposed: { label: "Esito da registrare", className: "text-concrete" },
  accepted: { label: "Accettata", className: "text-ok" },
  rejected: { label: "Rifiutata", className: "text-danger" },
  superseded: { label: "Superata", className: "text-concrete line-through" },
} as const;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl bg-paper p-5 ring-1 ring-line">
      <h2 className="mb-4 text-lg font-bold">{title}</h2>
      {children}
    </section>
  );
}

function Facts({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-3">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt className="text-concrete">{k}</dt>
          <dd className="font-semibold">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

async function LeadView({ params }: { params: PageProps<"/admin/lead/[id]">["params"] }) {
  await requireAdmin();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const data = await getLeadDetail(id);
  if (!data) notFound();
  const { lead, customer, motorcycle: moto, photos, history, offers, buyBox } = data;

  const purchased = lead.status === "purchased";
  const acceptedOffer = offers.find((o) => o.status === "accepted");
  const motoName = `${moto.brand} ${moto.model}${moto.displacement ? ` ${moto.displacement}` : ""}`;
  const messageInput = {
    firstName: customer.firstName,
    code: lead.code,
    motoName,
    // l'offerta in corso: la più recente ancora «proposta» (offers è ordinato dalla più recente)
    offerAmount: acceptedOffer?.amount ?? offers.find((o) => o.status === "proposed")?.amount ?? null,
  };
  const kindLinks = MESSAGE_KINDS.map((k) => ({
    ...k,
    whatsapp: whatsappLink(messageFor(k.id, messageInput, BRAND.area), customer.phone),
    mailto: customerMailto(customer.email, messageInput, k.id, BRAND.area),
  }));

  const notificationsConfigured = emailNotificationsConfigured();
  const notification = describeNotification(lead, formatDateTime, MAX_ATTEMPTS, notificationsConfigured);
  const sender = notificationSenderInfo();
  const canRetryNotification = canOfferManualRetry(lead);
  const manualRetries = await recentManualRetries(lead.id);

  return (
    <>
      <Link href="/admin" className="text-sm font-semibold text-concrete hover:text-asphalt">
        ← Tutte le richieste
      </Link>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="display text-4xl md:text-5xl">{motoName}</h1>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-concrete">
            <StatusBadge status={lead.status} />
            <span>Richiesta {lead.code}</span>
            <span>ricevuta il {formatDateTime(lead.createdAt)}</span>
            {buyBox ? (
              <span className="rounded bg-notice px-1.5 py-0.5 text-xs font-bold text-asphalt">
                Buy Box: priorità {PRIORITY_LABELS[buyBox.priority].toLowerCase()}
              </span>
            ) : (
              <span className="rounded bg-line px-1.5 py-0.5 text-xs font-bold">Fuori Buy Box</span>
            )}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_380px]">
        {/* Colonna dati */}
        <div className="space-y-5">
          <Section title="Moto">
            <Facts
              items={[
                ["Marca", moto.brand],
                ["Modello", moto.model],
                ["Versione", moto.version || "—"],
                ["Anno", moto.year],
                ["Cilindrata", moto.displacement ? `${moto.displacement} cc` : "—"],
                ["Km", formatKm(lead.mileage)],
                ["Funzionante", lead.isRunning ? "Sì" : "No"],
                ["Incidenti", TRI_LABELS[lead.accident]],
                ["Problemi meccanici", TRI_LABELS[lead.mechanicalIssues]],
                ["Manutenzione regolare", TRI_LABELS[lead.maintenance]],
              ]}
            />
          </Section>

          <Section title="Notifica email">
            <p className="text-sm">
              <span
                className={`rounded px-1.5 py-0.5 text-xs font-bold ${
                  notification.tone === "ok"
                    ? "bg-ok/15 text-ok"
                    : notification.tone === "bad"
                      ? "bg-danger/15 text-danger"
                      : "bg-line text-asphalt"
                }`}
              >
                {notification.label}
              </span>
              {notification.detail && <span className="ml-2 text-concrete">{notification.detail}</span>}
              <span className="ml-2 text-concrete">
                Mittente in uso: {sender.address}
                {sender.fromEnv ? "" : " (NOTIFY_EMAIL_FROM non letta dal server: mittente di prova)"}
              </span>
            </p>
            {canRetryNotification && <RetryNotificationForm leadId={lead.id} exhausted={lead.notificationAttempts >= MAX_ATTEMPTS} />}
            {manualRetries.length > 0 && (
              <ul className="mt-3 space-y-0.5 text-xs text-concrete">
                {manualRetries.map((r) => (
                  <li key={r.at.toISOString()}>
                    Riprovata a mano il {formatDateTime(r.at)} da {r.by}: {MANUAL_OUTCOME[r.outcome] ?? r.outcome}
                  </li>
                ))}
              </ul>
            )}
          </Section>

          <Section title="Scheda di valutazione (interna)">
            <Suspense fallback={<p className="text-concrete">Carico la scheda…</p>}>
              <AppraisalPanel leadId={lead.id} vehicle={{ brand: moto.brand, model: moto.model, year: moto.year, mileage: lead.mileage }} />
            </Suspense>
          </Section>

          <Section title="Motore automatico (secondario)">
            {/* il motore automatico resta com'era (importi pubblici spenti): lo strumento operativo è la scheda qui sopra */}
            <details>
              <summary className="cursor-pointer text-sm font-bold">Mostra la valutazione automatica</summary>
              <div className="mt-3">
                <Suspense fallback={<p className="text-concrete">Carico la valutazione…</p>}>
                  <ValuationPanel leadId={lead.id} />
                </Suspense>
              </div>
            </details>
          </Section>
          <Section title={`Foto (${photos.length})`}>
            {photos.length === 0 ? (
              <p className="text-sm text-concrete">
                Nessuna foto caricata. Il cliente potrebbe mandarle su WhatsApp.
              </p>
            ) : (
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {photos.map((p) => (
                  <li key={p.id}>
                    <a
                      href={`/api/admin/photos/${p.id}`}
                      target="_blank"
                      rel="noopener"
                      className="block aspect-[4/3] overflow-hidden rounded-lg bg-line"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element -- immagini private, servite con controllo accesso */}
                      <img src={`/api/admin/photos/${p.id}`} alt="Foto moto" loading="lazy" className="h-full w-full object-cover" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Section>

          <Section title="Cliente">
            <Facts
              items={[
                ["Nome", `${customer.firstName} ${customer.lastName}`],
                ["Comune", customer.city],
                ["Preferisce", CONTACT_LABELS[lead.preferredContact]],
                ["Telefono", customer.phone],
                ["Email", customer.email],
                ["Consenso privacy", formatDate(customer.privacyConsentAt)],
              ]}
            />
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={`tel:${customer.phone}`} className="inline-flex h-10 items-center rounded-lg px-4 text-sm font-bold ring-1 ring-line">
                Chiama
              </a>
            </div>
            <div className="mt-5">
              <p className="text-sm font-bold">Scegli il messaggio da inviare</p>
              <p className="mt-0.5 text-xs text-concrete">Il testo si apre già scritto e lo puoi modificare prima di inviarlo.</p>
              <ul className="mt-3 divide-y divide-line rounded-lg ring-1 ring-line">
                {kindLinks.map((k) => (
                  <li key={k.id} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5">
                    <span className="text-sm font-semibold">{k.label}</span>
                    <span className="flex gap-2">
                      {k.whatsapp && (
                        <a
                          href={k.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center rounded-lg bg-ok px-3 text-sm font-bold text-paper"
                        >
                          WhatsApp
                        </a>
                      )}
                      <a href={k.mailto} className="inline-flex h-9 items-center rounded-lg px-3 text-sm font-bold ring-1 ring-line">
                        Email
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            {(lead.utmSource || lead.utmCampaign) && (
              <p className="mt-4 text-xs text-concrete">
                Provenienza: {[lead.utmSource, lead.utmMedium, lead.utmCampaign].filter(Boolean).join(" / ")}
              </p>
            )}
          </Section>
        </div>

        {/* Colonna azioni */}
        <div className="space-y-5">
          <Section title="Stato">
            <StatusForm leadId={lead.id} status={lead.status} />
          </Section>

          <Section title="Offerte">
            {offers.length > 0 && (
              <ul className="mb-5 divide-y divide-line">
                {offers.map((o) => (
                  <li key={o.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                    <div>
                      <p className="display tabular text-2xl">{formatEur(o.amount)}</p>
                      <p className="text-xs text-concrete">
                        {formatDateTime(o.createdAt)}
                        {o.createdBy ? `, ${o.createdBy}` : ""}
                      </p>
                    </div>
                    {o.status === "proposed" && !purchased ? (
                      <OfferOutcomeButtons offerId={o.id} />
                    ) : (
                      <span className={`text-sm font-bold ${OFFER_STATUS[o.status].className}`}>
                        {OFFER_STATUS[o.status].label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
            <OfferForm leadId={lead.id} disabled={purchased} />
          </Section>

          <Section title="Acquisto">
            {purchased ? (
              <div>
                <p className="display tabular text-4xl text-ok">{formatEur(lead.purchasePrice)}</p>
                <p className="mt-1 text-sm text-concrete">
                  Acquistata il {lead.purchasedAt ? formatDate(lead.purchasedAt) : "—"}
                </p>
                <div className="mt-4">
                  <UndoPurchaseButton leadId={lead.id} />
                </div>
              </div>
            ) : (
              <PurchaseForm leadId={lead.id} suggestedPrice={acceptedOffer?.amount} />
            )}
          </Section>

          <Section title="Note">
            <NotesForm leadId={lead.id} notes={lead.notes} />
          </Section>

          <Section title="Storico stati">
            <ol className="space-y-3 text-sm">
              {history.map((h) => (
                <li key={h.id} className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-plate" aria-hidden />
                  <div>
                    <p className="font-semibold">
                      {h.fromStatus ? `${STATUS_LABELS[h.fromStatus]} → ` : ""}
                      {STATUS_LABELS[h.toStatus]}
                    </p>
                    <p className="text-xs text-concrete">
                      {formatDateTime(h.createdAt)}
                      {h.changedBy ? `, ${h.changedBy}` : ", dal sito"}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>
        </div>
      </div>
    </>
  );
}
