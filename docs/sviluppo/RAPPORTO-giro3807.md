# Giro 3807 · PO-4034 — ingresso in campo più spettacolare

Richiesta di Antonio, 30/12 01:00 Roma: «Più spettacolare» (scena 3D dell'ingresso delle squadre), poi 01:02 «Se riesci anche a rendere più spettacolare l'ingresso in campo tanto di guadagnato!».

## Cosa cambia (src/12, `_sp3807` / `_tk3807`)
- **Fiammate** ai lati della bocca del tunnel mentre escono le squadre: 4 getti, 4 vampate fra 0,45 e 3,3 s di scena (l'inquadratura del tunnel). Solo nelle gare di cartello (derby, coppe, finali, Nazionale, tier >= 2, importanza >= 7, presentazione).
- **Flash dei telefoni** in tribuna, sera e notte (di giorno no): 120 / 260 / 360 punti (normale / cartello / finale), metà al tramonto, sui posti veri della folla.
- **Fuochi** sopra la tribuna inquadrata dopo le fiammate, nelle gare di cartello, nei colori del club di casa alternati all'oro, col tempo della scena.
- Tutto `PointsMaterial` additivo con la trama `_punto1810` dei fuochi esistenti: nessun corpo, nessuna luce, nessun materiale nuovo per i corpi. Durata dell'ingresso invariata. Fuori dall'ingresso tutto nascosto.

## Trappole misurate
- I posti della folla (`folla129.posti`) stanno nel sistema del genitore della mesh della folla, non di `stadiumRoot`: messi in `stadiumRoot` i flash finivano fuori dallo stadio (testimone `flNdc`).
- Ripartendo tutte insieme le particelle di una fiammata facevano una palla, non una colonna: ripartenza sfalsata.
- I fuochi aggiornati col dt del ciclo generale, sul banco a passo fisso (`__CPM_DT60`), duravano pochi fotogrammi: quelli dell'ingresso ora li muove `_tk3807` col tempo di scena.
- Un fuoco a caso nel cielo finiva fuori dal quadro: nasce davanti alla camera, sopra la tribuna inquadrata.

## Prove
- Guardiano nuovo `npm run ingresso-3807` (corpi accesi): verde (cartello di notte: 4 getti, ~150 fiamme, ~44 flash insieme, 8 fuochi; normale di giorno: niente), rosso `__CPM_NO_G3807` esce rosso.
- Verdi: tunnel-285, ingresso-2471, semina-3716. `tunnel-245` oltre i 10 minuti della chiamata: non giudicato qui, al treno.
- Sonda `film-3807.mjs` (video a passo fisso ricampionato sul tempo di scena). Video prima/dopo: giri/3807/ingresso-prima-dopo.mp4.

## Secondo passaggio (30/12 notte, dopo la foto prima/dopo)

La prima stesura si vedeva poco: fiammate come palline vicino a terra, fuochi come pochi puntini davanti alla coreografia.
Rifatto tutto `_sp3807`/`_tk3807` (src/12), sempre senza corpi, luci o programmi nuovi (Points additivi con la trama
`_punto1810` e due dischi MeshBasic):

- **Gare di cartello:** quattro colonne di fuoco sui pilastri della bocca (x ±3,45 e ±6,4) alte 4,8-5,6 u (l'arco è 3),
  in quattro strati: corpo arancio, cuore giallo, lingua rossa in cima, scintille che ricadono; il calore sulla facciata
  dietro ogni getto e il riflesso caldo sul prato davanti alla bocca. Tre vampate in 3,2 s.
- **Ogni partita:** due fontane di scintille fredde sui pilastri e il faro dorato sull'eroe che esce per primo (colonna di
  luce + cerchio sul prato), solo nella ripresa della bocca (visto dall'orbita era una striscia sul prato).
- **Regia della bocca** (ramo `prog===-2`): camera a 1,4 u che guarda in su, a 7,2 u di lato e 4,9 u davanti alla bocca,
  sguardo fino al 40% sull'eroe; poi l'orbita come prima (apertura sullo stadio).
- **Fuochi** (cartello, nell'apertura sullo stadio fino a 0,8 s prima della fine dell'orbita): razzo con scia, scoppio
  bianco che vira al colore, 110 scintille con scia, caduta e scintillio; nel terzo alto del quadro, scartando i punti
  vicini alle maglie della coreografia (riquadri misurati sulle istanze, non sulla geometria). Colori: primo del club,
  oro, secondo del club solo se colorato (il bianco faceva scoppi di cotone).

Misure sul banco:
- `ingresso-3807` verde + rosso (EXIT 0), guardiano aggiornato: cartello 4 getti di fuoco, colonne >150 punti,
  scintille, faro, flash, ≥3 fuochi tutti nel quadro alto; normale di giorno 2 fontane, faro, niente fuoco/flash/fuochi.
- Costo del calcolo: 0,049 ms a fotogramma in media, 0,9 ms il massimo (903 fotogrammi, testimone `W.ms`).
- CPU x4 (`fluidita-3807.mjs`, bracci alternati, dopo 4 s di ingresso): mediana 395 ms contro 427 ms del prima: uguali
  entro il rumore (il banco disegna in software, il tempo è quasi tutto disegno). Una terza prova non ha dato fotogrammi.
- `tunnel-245`, `tunnel-285`, `ingresso-2471`, `ingresso-276`, `ingresso-3807` su Actions (corsa 52656389836, commit faa33568).

Video: `giri/3807/secondo/ingresso-cartello-prima-dopo.mp4` e `ingresso-normale-prima-dopo.mp4` (project files).
