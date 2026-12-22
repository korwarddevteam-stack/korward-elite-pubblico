# Giro 1170 · PO-1396 — Visita all'ospedale: un reparto di pediatria credibile

**Richiesta (Antonio, 21/12 14:27):** «Mi raccomando, alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici.»
Secondo pezzo del giro sulle scene 3D fuori partita.

## Cosa si vedeva (a tutto schermo, 412 x 915)
Muro pastello di un colore solo che finiva a un terzo del quadro (sopra si vedeva il fondo), pavimento grigio uniforme sul 40% del quadro,
cinque «omini» a stecchini sul muro. Foto: `docs/sviluppo/giro1170/ospedale-prima.jpg`.

## Cosa cambia (src/16, `_reparto1170`, rosso `__CPM_NO_G1170`)
- Muro alto 6 m con un murale (colline, alberi, nuvole, sole) sopra una zoccolatura col corrimano.
- Pavimento in vinile a piastrelle da 60 cm con la grana; tappeto da gioco tondo a spicchi col colore del club al centro.
- Finestra con telaio, davanzale, vista fuori e due tende con le pieghe.
- Quattro disegni a pastello attaccati con lo scotch: il campione col 9 nei colori del club, la casa col sole, la porta col «GOL!», il cuore «GRAZIE!».
- Letto con testiera e sponda, asta della flebo con la sacca, monitor a braccio col battito.
- Scaffale dei giochi con scatole colorate e un orsetto.
- Nessuna luce nuova: la compensazione della pelle degli impegni resta quella tarata. Tutto procedurale, nessun file nuovo.
Foto dopo: `docs/sviluppo/giro1170/ospedale-dopo.jpg`.

## Misure (guardiano `npm run ospedale-1170`, due pagine nuove)
| | verde | rosso (stanza di prima) |
|---|---|---|
| oggetti aggiunti | 41 | 0 |
| dettaglio del muro ai lati delle teste (gradiente medio) | 5,86 | 1,38 |
| dettaglio del pavimento davanti | 1,01 | 0,01 |
| corpi in scena | 4 | 4 |
| fotogrammi/s sul banco software | 11,7-12,7 | 15-15,3 |
| texture della scena | 11,70 Mpx | 10,37 Mpx |
| heap dopo due raccolte forzate | 48 MB | 47 MB |
Costo: +1,33 Mpx di texture (quasi tutto il murale 1024x512 e il tappeto 512x512), +1 MB di heap, fotogrammi 0,78-0,85 del rosso sul banco.

## Guardiani vicini
`impegni-863` (cinque bracci) verde · `bimbi-1095` verde (verde + rosso) · `test:logic` 81/81 · `mappa-unica` verde.
