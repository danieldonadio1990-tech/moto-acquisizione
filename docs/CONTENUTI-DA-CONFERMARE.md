# Contenuti da confermare dal titolare

Il sito pubblica **solo** informazioni confermate. La sezione «Prima di accettare» della home (`TRANSPARENCY` in
`src/config/home-content.ts`) mostra una voce solo se `answer` contiene un testo: con `answer: null` la voce non compare.

## Confermato e già pubblicato
- Area: Milano e provincia.
- Ricontatto entro 24-48 ore dalla ricezione della richiesta.
- Consegna/ritiro: «Se raggiungiamo un accordo, definiamo insieme dove e come effettuare la consegna della moto.»
- La richiesta è gestita direttamente da Compriamo Moto e non viene inoltrata a intermediari.
- Come formuliamo la proposta (confermato dal titolare il 2026-12-20): «Partiamo dai dati e dalle foto che ci invii, poi verifichiamo le condizioni della moto dal vivo prima di confermare l'importo.»
- Pagamento (confermato dal titolare il 2026-12-20): «Il pagamento avviene con bonifico bancario, al momento del passaggio di proprietà.»
- Passaggio di proprietà (confermato dal titolare il 2026-12-20): «Della pratica di passaggio di proprietà e delle relative spese ci occupiamo noi.»

## Da confermare (NON pubblicato)
Nessuna voce di `TRANSPARENCY` in attesa.

Altri punti non pubblicati: costi di ritiro, gratuità della valutazione (la parola «gratis» è stata tolta dal sito),
telefono e WhatsApp (oggi mancano, `CONTACTS` in `src/config/business.ts`).

## Come pubblicare una voce
Sostituire `answer: null` con il testo confermato in `src/config/home-content.ts`. Nessun'altra modifica.
