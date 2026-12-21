# Conformità minima (GDPR e sito) — stato al 2026-12-21

Non è una consulenza legale e non certifica la conformità: elenca cosa fa il sito e cosa resta da verificare al titolare.

## Registro dei trattamenti (art. 30 GDPR, versione minima)
| Trattamento | Dati | Base giuridica | Conservazione | Destinatari |
|---|---|---|---|---|
| Richiesta di valutazione e trattativa | contatto, dati moto, foto, offerte | misure precontrattuali (6.1.b) | 12 mesi dall'ultima attività, poi cancellati in automatico | Netlify, Neon, Supabase, Resend, Gmail |
| Foto della moto | immagini senza metadati | 6.1.b | 15 giorni, poi cancellate in automatico | Supabase |
| Acquisto concluso | dati fiscali/civilistici | obbligo di legge (6.1.c) | 10 anni dall'acquisto, poi cancellati in automatico | commercialista, se presente |
| Email di conferma | nome, email, riepilogo | 6.1.b | con la richiesta | Resend |
| Consenso marketing (facoltativo) | scelta, data, versione testo | consenso (6.1.a) | registro con la richiesta; prova minima pseudonimizzata 5 anni | — |
| Statistiche aggregate e anti-abuso | ID casuale di sessione, codici derivati | legittimo interesse (6.1.f) | sessione / da minuti a un giorno | — |

Cancellazione automatica: `src/modules/privacy/retention.ts`, chiamata ogni giorno dal workflow `photo-cleanup` (stessa rotta). Periodi in `src/modules/privacy/retention-periods.ts`.

## Da verificare a cura del titolare (il codice non può farlo)
1. **Trasferimenti fuori dal SEE**: per Netlify, Neon, Supabase, Resend, Google (Gmail) e Meta (WhatsApp) controllare e accettare nelle rispettive impostazioni il contratto di trattamento dati (DPA) e le garanzie (clausole contrattuali standard / EU-US Data Privacy Framework). Fatto questo si può scrivere la garanzia nell'informativa (oggi dichiara di non averlo verificato).
2. **Dati d'impresa obbligatori per un sito commerciale** (D.Lgs. 70/2003, art. 7): oltre a sede, P.IVA, email e PEC già presenti, verificare se serve indicare il numero di iscrizione al Registro delle imprese (REA).
3. **Attività di acquisto di beni usati**: verificare con il Comune/Questura o con la camera di commercio gli adempimenti dell'attività (es. comunicazioni e registro per il commercio di cose usate). Non riguarda il sito, ma l'attività.
4. **Periodi di conservazione**: 12 mesi / 10 anni / 5 anni sono scelte del titolare senza revisione di un professionista.
5. **Passaggio dell'informativa a "1.0"** (`PRIVACY_POLICY_VERSION` in `src/config/business.ts`): accende da sola l'indicizzazione su Google. Farlo solo dopo i punti 1–4.
