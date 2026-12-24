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
1. ~~Trasferimenti fuori dal SEE~~ **Verificato il 2026-12-24 leggendo i contratti pubblici (DPA)**: Netlify (DPA parte del contratto self-serve; trasferimenti su EU-U.S. DPF), Neon (DPA con DPF e clausole contrattuali standard richiamate nel contratto), Supabase (accettare il contratto equivale a firmare le clausole standard, art. 12.2) e Resend (DPA vincolante all'accettazione dei termini, clausole standard e DPF). Nessuna firma separata richiesta. **Gmail: decisione del titolare del 2026-12-24 di mantenerlo per ora e passare a Google Workspace quando ci sarà affluenza sul sito** (account gratuito, senza contratto di trattamento dati: per una conformità rigorosa serve Google Workspace) e WhatsApp, usato solo se scelto dal cliente.
2. ~~Dati d'impresa obbligatori (D.Lgs. 70/2003, art. 7)~~ **Fatto il 2026-12-24**: aggiunto il numero REA (MI-2741022) a footer, Chi siamo, Termini e informativa.
3. **Attività di acquisto di beni usati**: verificare con il Comune/Questura o con la camera di commercio gli adempimenti dell'attività (es. comunicazioni e registro per il commercio di cose usate). Non riguarda il sito, ma l'attività.
4. **Periodi di conservazione**: 12 mesi / 10 anni / 5 anni sono scelte del titolare senza revisione di un professionista.
5. **Passaggio dell'informativa a "1.0"** (`PRIVACY_POLICY_VERSION` in `src/config/business.ts`): accende da sola l'indicizzazione su Google. Farlo solo dopo i punti 1–4.
