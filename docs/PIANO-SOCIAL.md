# Piano social di partenza — Compriamo Moto (bozza, nulla è pubblicato)

Fonti dei testi: `src/config/home-content.ts` e `docs/CONTENUTI-DA-CONFERMARE.md` (solo affermazioni già confermate dal titolare).

## 1. Strategia essenziale (costo zero all'inizio)

Pubblico: proprietari di moto usate a Milano e provincia che vogliono vendere senza pubblicare annunci.

Ordine consigliato:
1. **Google Business Profile** (gratuito): chi cerca «vendere moto Milano» lo trova su Maps/Google. Richiede una verifica (cartolina, telefono o video) e un indirizzo/area di servizio: da decidere con il titolare. Pubblicare solo dopo conferma dei dati.
2. **Facebook (pagina) + Instagram (account business)**, collegati: un solo set di contenuti, due vetrine. Instagram per l'immagine di marca, Facebook per i gruppi locali.
3. **Gruppi Facebook locali di motociclisti** (Milano/Lombardia): leggere il regolamento, molti vietano la promozione. Partecipare con post utili, non spam; chiedere permesso agli amministratori.
4. **Facebook Marketplace**: possibile solo se non viola le regole (non è un annuncio di una moto in vendita ma una ricerca/acquisto): da verificare prima, altrimenti saltare.
5. **TikTok**: solo dopo 3-4 settimane, se c'è tempo per video brevi. Non è prioritario.

Perché: i proprietari che vendono cercano su Google e nei gruppi locali; Instagram/Facebook danno credibilità e un canale per gli annunci a pagamento futuri.

## 2. Calendario di 2 settimane (3 post a settimana + storie opzionali)

Link da usare: vedi sezione 4. Tutti i testi usano solo affermazioni confermate. Niente «gratis», prezzi, numeri di moto acquistate o recensioni.

**Settimana 1**
- **Giorno 1 – Presentazione**
  «Vendi la tua moto a Milano? Compriamo Moto acquista moto usate direttamente dai proprietari, a Milano e provincia. Non siamo un portale di annunci né un intermediario: l'acquirente siamo noi. Raccontaci la tua moto dal sito: [link]»
- **Giorno 3 – Come funziona**
  «3 passi, nessun annuncio da pubblicare: 1) Raccontaci la tua moto con dati e, se vuoi, foto. 2) Ti ricontattiamo entro 24-48 ore. 3) Se raggiungiamo un accordo, definiamo pagamento, documenti e consegna. Parti da qui: [link]»
- **Giorno 5 – Niente sconosciuti**
  «Niente annunci da pubblicare, niente messaggi di sconosciuti, niente ricerca di acquirenti. Parli con Compriamo Moto dall'inizio alla fine. Milano e provincia. [link]»

**Settimana 2**
- **Giorno 8 – Pagamento e passaggio**
  «Come funziona il pagamento? Con bonifico bancario, al momento del passaggio di proprietà. Della pratica di passaggio e delle relative spese ci occupiamo noi. [link]»
- **Giorno 10 – Valutazione onesta**
  «La valutazione iniziale è preliminare: partiamo dai dati e dalle foto che ci invii, poi verifichiamo le condizioni della moto dal vivo prima di confermare l'importo. Preferiamo non darti un numero che poi cambia. [link]»
- **Giorno 12 – Nessun obbligo**
  «Inviare la richiesta non ti impegna: ricevi la nostra proposta e decidi tu se accettarla. Moto di ogni marca e modello, a Milano e provincia. [link]»

Storie/reel (facoltativi): una domanda delle FAQ del sito per volta (es. «Sono obbligato a vendere? No.»).

Bio Instagram/Facebook: «Acquistiamo moto usate direttamente dai proprietari. Milano e provincia. Risposta entro 24-48 ore.» + link.

## 3. Prompt per immagini e video

Regola: le immagini generate non vanno presentate come moto reali in vendita o modelli specifici; aggiungere nella didascalia «Immagine illustrativa» quando necessario. Niente targhe, volti riconoscibili, loghi di marche.

Stile comune: «grafica pulita e moderna, palette grafite #15181B, bianco sporco #FBFBF8, un solo accento giallo segnale #F1BF1A, molto spazio vuoto, tipografia condensata maiuscola, nessun testo piccolo».

- Post 1:1 «Vendi la tua moto»: «Illustrazione piatta di una moto generica vista di lato, in grafite su fondo bianco sporco, dettaglio giallo #F1BF1A sulla ruota posteriore, composizione minimalista, spazio in alto per un titolo».
- Post «3 passi»: «Tre icone semplici (modulo, telefono, stretta di mano) in linea grafite con accento giallo #F1BF1A, fondo bianco sporco, layout orizzontale 4:5».
- Immagine atmosfera: «Garage ordinato di sera, moto generica coperta da luce calda, nessuna targa né marchio visibili, stile fotografico sobrio, toni grafite».
- Video 8-10 s verticale 9:16: «Animazione: sul fondo grafite compare il titolo "LA TUA MOTO, LA ACQUISTIAMO NOI" in bianco, una linea gialla lo sottolinea, poi appare il logo Compriamo Moto; movimento lento, nessuna musica con diritti».
Logo e avatar già pronti in `public/brand/v2/` (`avatar-1024.png`, `lockup.svg`).

## 4. Misurare i risultati (UTM)

Il sito salva `utm_source`, `utm_medium`, `utm_campaign` con la richiesta. `utm_content` e `fbclid`/`ttclid` NON vengono salvati (vedi `docs/PUBBLICITA.md`): per distinguere i post usare `utm_campaign` diverso per ciascuno.

Formato: `https://compriamo-moto.it/?utm_source=SORGENTE&utm_medium=MEZZO&utm_campaign=CAMPAGNA`

- Instagram bio: `utm_source=instagram&utm_medium=social_bio&utm_campaign=bio`
- Instagram post: `utm_source=instagram&utm_medium=social&utm_campaign=post_g1` (g3, g5…)
- Facebook pagina: `utm_source=facebook&utm_medium=social&utm_campaign=post_g1`
- Gruppi Facebook: `utm_source=facebook&utm_medium=gruppo&utm_campaign=gruppo_nome`
- Google Business Profile: `utm_source=google&utm_medium=gbp&utm_campaign=scheda`
- TikTok: `utm_source=tiktok&utm_medium=social&utm_campaign=video_01`

Numeri da guardare ogni settimana: visite al sito per sorgente, richieste ricevute per sorgente (costo per richiesta = spesa ÷ richieste), richieste poi diventate acquisti. Non creare richieste di test in produzione senza permesso.

## 5. Prima di spendere in annunci

- Almeno 2-3 settimane di contenuti organici e qualche richiesta reale per capire cosa funziona.
- Conferma esplicita del titolare su budget, testi e immagini.
- Dati dell'attività e profili social inseriti in `src/config/business.ts`, con telefono/WhatsApp se si vuole usarli (oggi mancano).
- Il sito non ha pixel o tracker pubblicitari e `ADS.enabled` è `false`: per annunci con pixel serve una modifica separata (consenso cookie, informativa privacy, CSP). Senza pixel si possono comunque fare annunci con link UTM e misurare le richieste.
- Verificare le regole Meta per annunci di acquisto di veicoli e che nessun testo prometta prezzi, garanzie o pagamenti immediati.
- Budget iniziale ipotetico: partire con una cifra piccola e fissa (decisa dal titolare), area Milano e provincia, durata 7 giorni.
