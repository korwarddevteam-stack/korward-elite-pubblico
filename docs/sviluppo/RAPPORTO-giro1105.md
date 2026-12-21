# Giro 1105 (PO-1335) · mani, dita e fluidità nelle scene fuori partita — pezzo 1: polsini

Mandato (coordinatore 21/12, regole di Antonio 16/12 «Occhio sempre nelle scene 3D alle mani, al numero di dita e alla fluidità dei movimenti»): giro di qualità con foto a 412 px, difetti peggiori uno per commit, senza alzare memoria e tempi.

## Censimento
- `mani-1029` e `fluidita-1029` sulle scene fuori partita: nessun dito piegato al contrario o fuso, 0 scatti di fluidità (parata 3 su 692, già noto).
- Primi piani nuovi (`mani-primo-piano-1105.mjs`, camera a 0,55 m dalla mano lungo lo sguardo della camera di gioco, 412 px):
  1. **polsini a denti di sega** su tute e camici a maniche lunghe (autografi, bordocampo, firma, infermeria): il bordo manica/pelle seguiva i triangoli interi del modello. Il più visibile.
  2. unghie chiare e contornate (ufficio, ospedale, scuola): prossimo pezzo.
  3. piccole macchie chiare sul dorso: minori.
  4. mano bianca low-poly dell'intervista: è `InterviewStage3D`, codice morto (si usa la 2D).

## Pezzo 1: polsini dritti
- Causa: in `_trama573` (src/12) la maschera MANO disegnava solo i triangoli interamente della mano: il bordo era la spezzata dei triangoli.
- Correzione: per ogni lato un piano perpendicolare all'avambraccio (posa di riposo, ossa `hand_`/`lowerarm_`), al 4 % dell'avambraccio oltre l'articolazione del polso; la distanza firmata dei vertici si interpola nei triangoli misti e la pelle si disegna fino all'isolinea, texel per texel. Una volta al caricamento della trama, nessuna memoria in più (stessa tela).
- Al 6 % prima del polso o sull'articolazione la pelle saliva sul braccio del medico (`infermiera-1049` C: 67 e 15 px contro 3): da qui il 4 % oltre.
- Guardiano `npm run polsini-1105` (firma, bordocampo, infermeria, autografi): DENTI = p90-p10 della distanza assiale dei texel di bordo / lunghezza avambraccio, media dei due polsi. **Verde 0,013** (0,012/0,013), **rosso `__CPM_NO_G1105` 0,073**. Soglie 0,045 / 0,06.
- Rigiocati: `infermiera-1049` verde, `abito-573` verde.
- Foto prima/dopo: `polsini-prima-dopo.png` (project-files giri/giro1105/).
