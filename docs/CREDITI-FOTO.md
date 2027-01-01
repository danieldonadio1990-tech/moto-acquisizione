# Registro delle fotografie (fonte e licenza)

**Dal 2027-01-01 il sito usa solo foto proprie** (`public/photos/garage-*.webp`): scooter dell'azienda fotografati dal titolare, sfondo
sostituito con uno neutro. Nessun credito di terzi. Le sezioni sulle immagini generate qui sotto sono storico.

Da compilare per **ogni** fotografia pubblicata. Una foto senza riga completa in questa tabella non va pubblicata.

| Chiave | File | Soggetto | Autore | Fonte (link alla pagina di origine) | Licenza | Credito mostrato nel sito | Verificata il / da |
|---|---|---|---|---|---|---|---|
| `hero` | — | — | — | — | — | — | — |
| `hero_mobile` | — | — | — | — | — | — | — |
| `moto_1` | — | — | — | — | — | — | — |
| `moto_2` | — | — | — | — | — | — | — |
| `consegna` | — | — | — | — | — | — | — |
| `dettaglio` | — | — | — | — | — | — | — |

**Stato attuale: nessuna fotografia vera in uso; sei immagini generate (vedi sezione sotto).** Vedi `docs/IMMAGINI-DA-FORNIRE.md`.

## Candidate in verifica (NESSUNA ancora utilizzabile)
Fonti indicate dal committente. **La licenza non è stata verificata sulla pagina originale**: dall'ambiente di sviluppo
`commons.wikimedia.org` e `upload.wikimedia.org` non sono raggiungibili (rete limitata), quindi non è stato possibile
aprire le pagine né scaricare i file. Nessuna di queste immagini è nel sito.

| Chiave | Pagina candidata | Stato | Note emerse da una ricerca (da riverificare sulla pagina) |
|---|---|---|---|
| `honda_sh` | commons.wikimedia.org/wiki/File:Honda_SH_125_in_Fisciano.jpg | licenza e autore **non verificati** | il file risulta in *Category:Honda SH* (circa 1409 x 1347 px); la ricerca non mostra licenza né autore. Fisciano è in Campania: va bene per il modello, non è un contesto milanese |
| `piaggio_liberty` | commons.wikimedia.org/wiki/File:Piaggio_Liberty_02.jpg | **pagina non trovata** dalla ricerca | il nome potrebbe essere diverso o il file non esistere: va verificato il link |
| `kymco_agility` | commons.wikimedia.org/wiki/File:KYMCO_Agility_scooter.jpg | **sospetta** | una ricerca riporta CC BY-SA 2.0 (autore Daniel Ullrich, origine Flickr) ma anche che la pagina potrebbe descrivere un chiosco («Büdchen») e non uno scooter Kymco: **controllare che l'immagine mostri davvero una Kymco Agility** |
| `hero` | commons.wikimedia.org/wiki/File:Milan_Vespa_Scooters.jpg | **pagina non trovata** dalla ricerca | il nome potrebbe essere diverso o il file non esistere; inoltre è uno scatto di Vespa (non un Honda/Piaggio Liberty/Kymco) |

### Regole di accettazione (da applicare alla pagina originale di ogni file)
1. Licenza leggibile nella sezione «Licenza»: **CC0 / pubblico dominio / CC BY** (preferite) oppure **CC BY-SA** solo dopo
   decisione esplicita (la foto ridimensionata/ritagliata è un'opera derivata e andrebbe indicata come tale sotto la stessa
   licenza). **Mai** NC (non commerciale) o ND (non derivate).
2. Uso commerciale consentito, autore e link alla licenza registrati qui; modifiche (ritaglio, ridimensionamento,
   compressione) dichiarate nel credito.
3. L'immagine mostra davvero il modello indicato; qualità, luce e taglio coerenti con le altre tre.
4. Nessuna persona riconoscibile né targa leggibile senza liberatoria.


## Immagini generate (in uso nel sito)

Tutte e sei generate con ChatGPT (strumento NON nominato sul sito, per scelta del committente; il sito non riporta
né lo strumento né diciture sulle immagini generate, per scelta del committente del 2026-12-20). Data di generazione: 2026-12-20.
Prompt: stile grafite/sabbia/bianco sporco, moto naked generica, nessun logo/testo/targa/volto.
Uso commerciale degli output: **confermato dal committente il 2026-12-20** (i termini dello strumento lo consentono).

| Chiave | File | Formato | Note |
|---|---|---|---|
| `hero` | `public/photos/hero.webp` | 1600×1200 (4:3) | ritaglio a destra dell'originale 16:9 (1672×941) e ingrandimento a 1600×1200 |
| `hero_mobile` | `public/photos/ig-hero.webp` | 1080×1350 (4:5) | render 3D dalla Libreria 3D Compriamo Moto (solo smartphone) |
| `moto_1` | `public/photos/moto-1.webp` | 1200×1500 (4:5) | sostituita il 2026-12-20: la prima versione mostrava una moto diversa dalle altre |
| `moto_2` | `public/photos/moto-2.webp` | 1200×1500 (4:5) | ridimensionata dall'originale |
| `dettaglio` | `public/photos/dettaglio.webp` | 1200×1500 (4:5) | ridimensionata dall'originale |
| `consegna` | `public/photos/consegna.webp` | 1200×900 (4:3) | rigenerata in 4:3 nativo (1448×1086), ridimensionata |

Storico: una prima prova con Canva «generate-image» (2026-10-22) non è stata usata (solo anteprima 199×149).

Regole per le immagini generate: sono **immagini illustrative**, non fotografie documentarie né ritratti di un modello reale
o di una via di Milano; non si attribuiscono licenze CC di terzi; nessuna dicitura sul sito (scelta del titolare); da verificare
a cura del committente i termini d'uso commerciale di Canva prima della pubblicazione; controllare che non compaiano loghi,
testi o dettagli riconducibili a un marchio. Le tre card dei modelli restano **tipografiche** finché non si hanno foto
corrette (la fedeltà al modello Honda SH / Piaggio Liberty / Kymco Agility non è garantibile con un generatore).
