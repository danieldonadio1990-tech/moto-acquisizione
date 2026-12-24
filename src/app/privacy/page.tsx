import type { Metadata } from "next";
import { BrandMark } from "@/components/BrandMark";
import Link from "next/link";
import { LEGAL, PROVIDERS } from "@/config/business";
import { PHOTO_RETENTION_DAYS } from "@/modules/photos/limits";
import { CONSENT_EVIDENCE_RETENTION_YEARS, LEAD_RETENTION_MONTHS, PURCHASED_RETENTION_YEARS } from "@/modules/privacy/retention-periods";

export const metadata: Metadata = { title: "Informativa privacy", alternates: { canonical: "/privacy" } };

/**
 * Informativa privacy. I dati del titolare e dei fornitori vengono da src/config/business.ts (forniti dal titolare). Non è una dichiarazione
 * di conformità: restano da verificare i punti elencati in docs/FOTO-E-PRIVACY.md. Se il testo cambia, aggiornare PRIVACY_POLICY_VERSION.
 * Regola: nessun segnaposto, nessuna evidenziazione e nessuna affermazione non verificata (località dei dati, garanzie, tempi) nel testo pubblico.
 */
const mail = (a: string) => (
  <a href={`mailto:${a}`} className="font-semibold underline underline-offset-4">
    {a}
  </a>
);

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-10 md:py-16">
      <BrandMark />
      <p className="label mt-10 text-concrete">Privacy</p>
      <h1 className="display mt-2 text-5xl sm:text-6xl">Informativa privacy</h1>

      <div className="mt-8 space-y-8 text-base leading-relaxed text-asphalt-soft [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:uppercase [&_h2]:leading-none [&_h2]:text-asphalt [&_li]:mt-1.5 [&_ul]:list-disc [&_ul]:pl-5">
        <section>
          <h2>Chi tratta i tuoi dati</h2>
          <p>
            Titolare del trattamento: <strong>{LEGAL.holderName}</strong>, {LEGAL.legalForm}, che esercita l&apos;attività di {LEGAL.activity}. Sede legale:{" "}
            {LEGAL.address}. Partita IVA {LEGAL.vatNumber}, REA {LEGAL.rea}. Il sito è gestito direttamente dal titolare.
          </p>
          <p className="mt-2">
            Per qualsiasi domanda sui tuoi dati scrivi a {mail(LEGAL.privacyEmail)} oppure, via PEC, a {mail(LEGAL.pec)}.
          </p>
        </section>

        <section>
          <h2>Quali dati raccogliamo</h2>
          <ul>
            <li>
              <strong>Dati di contatto</strong>: nome, cognome, telefono, email, comune e il canale con cui preferisci
              essere ricontattato.
            </li>
            <li>
              <strong>Dati della moto</strong>: marca, modello, versione, anno, cilindrata, chilometri e le tue risposte
              sulle condizioni (funzionamento, incidenti, problemi meccanici, manutenzione).
            </li>
            <li>
              <strong>Fotografie</strong> che scegli di caricare. Possono mostrare la targa, persone o luoghi: ti
              chiediamo di inquadrare solo la moto. Dalle foto eliminiamo automaticamente i metadati, compresa la
              posizione GPS. Non ti chiediamo documenti d&apos;identità.
            </li>
            <li>
              <strong>Dati della trattativa</strong>: offerte, esito, prezzo e data dell&apos;eventuale acquisto, note
              interne sulla tua richiesta.
            </li>
            <li>
              <strong>Provenienza</strong>: se arrivi da un nostro annuncio o link, i parametri del link (es. il nome della
              campagna, &quot;UTM&quot;), salvati insieme alla richiesta.
            </li>
            <li>
              <strong>Presa visione</strong>: data e ora in cui hai confermato di aver letto questa informativa e la sua versione.
            </li>
            <li>
              <strong>Scelta sul consenso marketing</strong> (casella facoltativa del modulo): se l&apos;hai data oppure no, la data, la versione del testo che hai
              visto e, se la revochi, la data della revoca (vedi «Per quanto tempo li conserviamo»).
            </li>
          </ul>
          <p className="mt-2">
            <strong>Sicurezza.</strong> Il database non registra il tuo indirizzo IP. Per limitare gli abusi, mentre invii il
            modulo il sito conta i tentativi con codici derivati da indirizzo IP, telefono ed email (non leggibili e non
            l&apos;indirizzo in chiaro); questi codici restano per la durata del controllo, da pochi minuti a un giorno, e vengono poi rimossi dal sito. I fornitori che ospitano il sito possono conservare registri tecnici (log) per sicurezza e funzionamento.
          </p>
        </section>

        <section>
          <h2>Perché li usiamo</h2>
          <ul>
            <li>
              Valutare la tua moto, ricontattarti e, se vuoi, concludere l&apos;acquisto. Base giuridica: la tua
              richiesta, cioè misure precontrattuali e contratto (art. 6.1.b GDPR).
            </li>
            <li>
              Inviarti, dopo l&apos;invio della richiesta, un&apos;<strong>email di conferma di ricezione</strong> con il codice della richiesta e il riepilogo della tua moto.
              È un messaggio di servizio legato alla tua richiesta, non pubblicitario (art. 6.1.b GDPR).
            </li>
            <li>Adempiere agli obblighi fiscali e civilistici se acquistiamo la moto (art. 6.1.c GDPR).</li>
            <li>
              Inviarti via email novità, offerte e comunicazioni promozionali di Compriamo Moto, <strong>solo se spunti la casella facoltativa</strong> del modulo.
              Base giuridica: il tuo consenso (art. 6.1.a GDPR). La casella non è mai preselezionata e puoi inviare la richiesta anche senza spuntarla: la
              valutazione non cambia. Puoi <strong>revocare il consenso in qualsiasi momento</strong> scrivendo a {mail(LEGAL.privacyEmail)}; la revoca non
              pregiudica la liceità dei trattamenti fatti prima. Senza il tuo consenso non ti inviamo comunicazioni promozionali.
            </li>
            <li>
              Statistiche interne aggregate per capire come migliorare il servizio e quanto rendono i nostri annunci;
              sicurezza del sito e prevenzione di abusi. Base giuridica: nostro legittimo interesse (art. 6.1.f GDPR),
              al quale puoi opporti.
            </li>
          </ul>
          <p className="mt-2">
            I dati di contatto e della moto servono per la valutazione: senza, non possiamo rispondere. Le foto sono
            facoltative. Non vendiamo i tuoi dati e non li usiamo per pubblicità di terzi; le nostre comunicazioni promozionali le riceverai solo se dai il consenso. Il prezzo della moto si stima dai dati
            della moto e di mercato, non da caratteristiche personali; al momento nessuna offerta ti viene comunicata in
            modo automatico: ti risponde una persona.
          </p>
        </section>

        <section>
          <h2>Cookie e dati nel tuo browser</h2>
          <p>
            Il sito non usa cookie né strumenti di analisi o pubblicità di terze parti. Mentre compili il modulo, il tuo
            browser conserva sul tuo dispositivo, solo per la scheda aperta (<em>sessionStorage</em>), i dati che hai inserito, così non li
            perdi se ricarichi la pagina, insieme a un identificativo casuale e ai parametri del link: tutto si cancella quando chiudi
            la scheda.
          </p>
          <p className="mt-2">
            Contiamo in forma aggregata visite, clic e passaggi del modulo, con quell&apos;identificativo casuale. Questi
            conteggi non sono collegati al tuo nome né alla tua richiesta.
          </p>
        </section>

        <section>
          <h2>Chi può vedere i dati</h2>
          <ul>
            <li>Il titolare e, se presenti, le persone da lui autorizzate, solo per gestire la tua richiesta.</li>
            <li>
              Fornitori di servizi tecnici che trattano i dati per nostro conto: <strong>{PROVIDERS.hosting}</strong> (hosting del sito);{" "}
              <strong>{PROVIDERS.database}</strong> (database con i dati delle richieste, {PROVIDERS.databaseRegion}); <strong>{PROVIDERS.storage}</strong> (archivio
              delle foto); <strong>{PROVIDERS.notifications}</strong> (invio della notifica interna di nuova richiesta, che contiene il codice della richiesta e i
              dati della moto ma non i tuoi contatti, e dell&apos;email di conferma che ricevi tu, che contiene il tuo indirizzo email, il tuo nome e il riepilogo della moto); <strong>{PROVIDERS.mail}</strong> (posta elettronica con cui gestiamo le richieste e ti scriviamo).
            </li>
            <li>
              <strong>WhatsApp</strong>: se scegli WhatsApp come canale o ci scrivi su WhatsApp, la conversazione passa
              attraverso il servizio di Meta Platforms Ireland Ltd., che la tratta anche secondo la propria informativa. Lo usiamo solo se lo scegli
              tu: puoi sempre chiedere di essere contattato per telefono o email.
            </li>
          </ul>
        </section>

        <section>
          <h2>Trasferimenti fuori dall&apos;Unione europea</h2>
          <p>
            {PROVIDERS.hosting}, {PROVIDERS.database}, {PROVIDERS.storage} e {PROVIDERS.notifications} hanno sede o trattano dati anche fuori dallo Spazio economico
            europeo, ad esempio negli Stati Uniti. Il trasferimento si basa sull&apos;EU-U.S. Data Privacy Framework (decisione di adeguatezza della Commissione europea) o,
            in alternativa, sulle clausole contrattuali standard della Commissione europea, richiamate nei contratti di trattamento dei dati di ciascun fornitore.
            Per la posta elettronica e per WhatsApp, che usiamo solo per scriverti, valgono le condizioni dei rispettivi fornitori. Puoi chiedere informazioni
            aggiornate e una copia delle garanzie a {mail(LEGAL.privacyEmail)}.
          </p>
        </section>

        <section>
          <h2>Per quanto tempo li conserviamo</h2>
          <ul>
            <li>
              Richiesta senza acquisto: la cancelliamo in automatico (dati di contatto, dati della moto, foto e trattativa) dopo {LEAD_RETENTION_MONTHS} mesi
              dall&apos;ultima attività sulla richiesta. Puoi chiederne la cancellazione prima, in qualsiasi momento (vedi sotto).
            </li>
            <li>
              <strong>Fotografie</strong>: le conserviamo al massimo {PHOTO_RETENTION_DAYS} giorni dal caricamento, poi le eliminiamo (il file e il suo riferimento) in
              automatico. Se ti serve, puoi chiederne la cancellazione prima.
            </li>
            <li>
              Moto acquistata: i dati necessari agli obblighi fiscali e civilistici per {PURCHASED_RETENTION_YEARS} anni dalla data dell&apos;acquisto, poi li cancelliamo
              in automatico; le foto non necessarie si cancellano prima.
            </li>
            <li>
              Consenso marketing: la registrazione della scelta (data, versione del testo, stato) resta collegata alla tua richiesta finché la conserviamo.
              Se chiedi la cancellazione della richiesta, la cancelliamo ma <strong>conserviamo una prova minima pseudonimizzata</strong> del consenso o della revoca:
              solo lo stato, la versione del testo, l&apos;origine, la data e un codice irreversibile (HMAC) del tuo indirizzo email, senza nome, telefono, email in chiaro né
              collegamento alla richiesta. Serve a dimostrare, se necessario, che il consenso c&apos;era o che la revoca è stata rispettata, e a non reinserirti in elenchi
              promozionali se hai revocato. <strong>Non è un dato anonimo</strong>: chi dispone della chiave può verificare se un indirizzo noto vi compare. La conserviamo
              per {CONSENT_EVIDENCE_RETENTION_YEARS} anni dalla registrazione (tempo utile per far valere o difendere un diritto) e poi la cancelliamo in automatico.
            </li>
            <li>Statistiche: solo conteggi aggregati senza collegamento alla tua identità.</li>
          </ul>
        </section>

        <section>
          <h2>I tuoi diritti</h2>
          <p>
            Puoi chiedere in ogni momento di accedere ai tuoi dati, correggerli, cancellarli, limitarne l&apos;uso,
            riceverli in un formato leggibile (portabilità) e opporti ai trattamenti basati sul nostro legittimo
            interesse. Dove il trattamento si basa sul consenso (comunicazioni promozionali) puoi revocarlo quando vuoi. Puoi anche presentare reclamo al Garante per la protezione dei dati personali
            (garanteprivacy.it).
          </p>
        </section>

        <section>
          <h2>Come chiedere la cancellazione</h2>
          <p>
            Scrivi a {mail(LEGAL.privacyEmail)} (o via PEC a {mail(LEGAL.pec)}) indicando il codice della richiesta (lo trovi nella pagina
            di conferma) oppure email e telefono che hai usato. Potremmo chiederti di confermare la tua identità. Rispondiamo
            entro un mese: cancelliamo dati di contatto, dati della moto, foto e trattativa, salvo ciò che dobbiamo
            conservare per legge.
          </p>
        </section>
      </div>

      <p className="mt-10 border-t border-line pt-6 text-sm">
        <Link href="/" className="font-semibold underline underline-offset-4">
          Torna al sito
        </Link>
      </p>
    </main>
  );
}
