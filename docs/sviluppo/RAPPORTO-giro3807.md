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
