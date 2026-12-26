# Giri 3000-3004 (PO-3227-3231): i primi passi nella grafica del filo

Richiesta di Antonio, 26/12 14:30: «Tutti wizard iniziali-guida devono essere rivisti».

## Cosa vede il giocatore
- **3000 creazione**: due schermate col volto grande. Prima volto e nome, poi nazione e piede; «Squadra del cuore» (è `player.dreamClub`, con l'invito «Il tuo agente partirà da qui») e «Sfida in più» restano facoltative. Prima era una pagina sola, lunga, da scorrere.
- **3001 provini**: tolta la scheda che precedeva la vigilia e ripeteva le stesse cose; vigilia, esito e riepilogo nuovi. Le scelte «Gioca la partita» e «Gioca solo i momenti salienti» restano.
- **3002 offerte**: si tocca un club, si legge cosa offre, si firma in fondo.
- **3003 arrivo**: benvenuto e apertura di stagione in una schermata; «Prima scelgo maglia e presentazione» apre il percorso intero. Dall'esito dei provini alla Home: 3 tocchi.
- **3004 guida**: in partita 9 lezioni invece di 12 (tolte rischio, voto, avanti; testi più corti); una riga alla prima visita di Tu, Squadra, Affari (stagione 1, settimane 1-8, una volta sola); corretti i testi della guida dall'ingranaggio.

Vale solo col filo acceso. Chi ha una carriera avviata non rivede niente. Nessun campo nuovo nel salvataggio.

## Dove
`src/17` in fondo (`Crea3000`, `Vigilia3001`, `EsitoProvino3001`, `Offerte3002`, `Arrivo3003`, `PrimaVisita3004`), agganci di una riga in CreateScreen, OffersScreen, TrialFlow, TutorialOverlay, `src/13` (MatchdayCard), `src/15`, `src/18`; lezioni in `src/11`.
Ritirata: `window.__CPM_NO_G3000` … `__CPM_NO_G3004`.

## Guardiani
- `npm run primi-passi-3000` (384×758, 360×640, rosso): tocchi veri dalla creazione alla Home, niente da scorrere, tasti ≥ 44 px, Indietro del telefono, righe una volta sola, salvataggio vecchio intatto.
- `npm run guida-corta-3004`: la guida di 9 lezioni col filo acceso.
Col testo più grande su 360×640 riepilogo, offerte e arrivo scorrono; il tasto resta sempre in vista.


## Telefono debole (Antonio 26/12 15:06 «Ho provato su un altro telefono un po' vecchiotto»)

Banco: 360x640, processore 6 volte più lento, 200 KB/s, versione del sito compressa.

| | Prima | Dopo |
|---|---|---|
| Volti nella creazione | mai visti in 20 s | già presenti alla prima foto dopo il tocco |
| Suoni al primo tocco | tutti insieme, circa 3,7 MB | due per volta, dopo i volti |
| Scaricato fino alla vigilia | non misurato allo stesso punto | 6,6 MB |
| Titolo | tre passi tagliati dalla barra in basso | tutto in una schermata |

- `preparaVolti3003` (src/01): dal titolo, solo per chi comincia, indice e un volto per aspetto. `dopoVolti3003`: suoni (src/09) e modelli della partita (src/11) partono dopo i volti, al massimo 8 s dopo.
- Sagoma finché il volto non arriva; cambiando volto resta quello di prima, velato.
- La striscia «Preparo i giocatori» non si vede più sulle schermate dei primi passi né sul cartellino «PROVINO 1/3».
- Rosso `__CPM_NO_G3003`; prova D di `primi-passi-3000` (rete lenta, due bracci).
- Resta: avvio fino al titolo circa 15,6 s su quel banco e attesa prima della partita (thread «Rendere il gioco più rapido»); blocco di circa 0,9 s al tocco «Inizia i provini» (il tasto mostra subito la rotellina).
