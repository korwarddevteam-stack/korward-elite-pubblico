# Giro 1171 · PO-1397 — Spot del marchio: un set fotografico vero

**Richiesta (Antonio, 21/12 14:27):** «Mi raccomando, alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici.»
Terzo pezzo del giro sulle scene 3D fuori partita.

## Cosa si vedeva (a tutto schermo, 412 x 915)
Fondale bianco piatto con lo spigolo netto fra pavimento e muro a metà quadro, luce uguale dappertutto, nient'altro: softbox e
telecamera stanno fuori dal quadro verticale. Foto: `docs/sviluppo/giro1171/spot-prima.jpg`.

## Cosa cambia (src/16, `_studio1171`, rosso `__CPM_NO_G1171`)
- Fondale «limbo» con la curva di 1,6 m fra pavimento e muro (tornio sul profilo, sullo stesso arco di prima): niente spigolo.
- La luce dei softbox che cala verso i bordi e in alto (tela 512x512 sul fondale), pozza di luce sotto l'eroe disegnata prima dell'ombra (l'ombra resta).
- Traliccio in alto con tre fari, croci di nastro nel colore del club sul pavimento, cavi a terra verso i cavalletti, cassette di legno di scena.
- Nessuna luce nuova: la compensazione della pelle dello spot (D532 «impegno-spot») resta quella tarata.
Foto dopo: `docs/sviluppo/giro1171/spot-dopo.jpg`.

## Misure (guardiano `npm run spot-1171`, due pagine nuove)
| | verde | rosso (fondale di prima) |
|---|---|---|
| oggetti aggiunti | 33 | 0 |
| dettaglio in alto (traliccio e fari) | 8,81 | 0 |
| dettaglio del pavimento davanti (nastro, cavi) | 1,58-1,78 | 0,22-0,33 |
| fotogrammi/s sul banco software | 14,7-15,7 | 17,3-19 |
| texture della scena | 2,44 Mpx | 2,10 Mpx |
| heap dopo due raccolte forzate | 41 MB | 41 MB |
Lo spigolo del fondale di prima non ha un numero che separi i bracci (gradino medio di 2,5 livelli su 255, quanto la grana): si giudica dalla foto.
Tolta in prova la frase del marchio sotto il logo: finiva dietro la testa dell'eroe.

## Guardiani vicini
`impegni-863` (cinque bracci) verde · `pelle-1043` verde (spot: eroe 1,8/2,1) · `test:logic` 81/81 · `mappa-unica` verde.
