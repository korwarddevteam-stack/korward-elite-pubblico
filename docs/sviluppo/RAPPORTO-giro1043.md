# Giro 1043 · PO-1245 — pelle dei volti cotti dopo il velo

**Mandato.** Pelle delle teste cotte, a velo alzato (`_velo1029`), in firma, ufficio, impegni e autografi, col metodo dell'infermeria (giro 1029, `D532.infermeria`).

## Misura (sonda `tests/visual/misura-1043.mjs`)
Scena montata da sola sul banco (corpi accesi, 412×915), si aspetta il velo alzato, poi il testimone di pelle-240 (riquadro 0,18, `rif532`) misura ogni corpo con nome: CIE76 contro la **figurina** e contro il **ritratto** sugli stessi pixel. La sonda misura anche lo schermo vero (viso, collo, mani proiettati e letti dalla tela appena disegnata) e salva ritagli ingranditi.

Prima (figurina / ritratto):

| scena | prima | dopo | scelta |
|---|---|---|---|
| impegno spot (eroe) | 8,7-9,2 / 6,3-6,8 | 2,0-2,7 / 1,2-1,9 | fattore [1,16 0,94 0,92] |
| impegno scuola (eroe) | 8,1-10,1 / 7,5-9,6 | 2,0-3,3 / 0,9-4,3 | fattore [1,10 0,89 0,87] |
| autografi (eroe) | 12,9-16 / 10,9-14 | 5,6-8,7 / 4,2-7,4 | fattore [0,95 0,81 0,86] |
| autografi (bambini, mediana) | ~10 / ~11-13 | ~7-9 / ~8-9 | stesso fattore |
| impegno ospedale | 4,8-6,8 / 6,6-7,7 | — | NON toccato |
| impegno beneficenza | 3,1-3,6 / 5,4-5,9 | — | NON toccato |
| ufficio (mister) | 17,5 / 7,3 | — | NON toccato |
| firma, foto (eroe · presidente) | 9,5 · 11,6 / 7,0 · 6,2 | — | NON toccato |

## Perché tre scene non sono state toccate
- **Ufficio.** I 17,5 dalla figurina vengono dai baffi del mister dentro il riquadro; dal ritratto (stessi pixel) sta a 7,3. Il fattore che «correggeva» il 17,5 sullo schermo sbiancava il viso (ritaglio ingrandito): rifiutato.
- **Firma.** Nel primo piano della firma la misura cambia fra due prove (8 o 13: il corpo si piega sul foglio); nella foto, dopo l'ultimo lampo, è stabile. Lì un fattore unico migliora l'eroe e peggiora il presidente (la luce cambia fra primo piano e foto).
- **Ospedale.** Il fattore migliorava le due misure del testimone, ma sullo schermo ingrigiva il viso rispetto a collo e mani.

## Correzione
`src/16`, accanto a `D532.infermeria`: `D532['impegno-spot']`, `D532['impegno-scuola']`, `D532['autografi-883']`. Fattore sulla sola pelle della testa cotta (`_materiale470`): corpo, collo, mani, capelli e le altre scene invariati. Nessuna trama né materiale nuovo (tre numeri in un uniform che c'era già): memoria e fotogrammi invariati. Mani: stessi pixel a schermo nei due bracci (spot 226,188,150 in entrambi).

## Guardiano
`npm run pelle-1043` (riga src/16 della mappa): verde (spot/scuola ≤6 dalla figurina e ≤8 dal ritratto; autografi eroe ≤10, bambini mediana ≤11 e ≤12 dal ritratto; fattori di firma, ufficio, ospedale, beneficenza, infermeria, ritiro, spogliatoio identici al rosso) + rosso `__CPM_NO_G1043` che deve cadere. Misurato: verde, rosso cade (spot 9, scuola 9,3/9,4, autografi eroe 12,9).

## Controlli
`pelle-1043` verde+rosso · `impegni-863` verde (5 prove) · `autografi-883` verde (3 prove) · `autografi-1023` verde · `mappa-unica` verde.

Foto (412 px, sopra la scena intera, sotto il viso ingrandito): `giri/giro1043/*-prima-dopo.jpg` nei file del progetto.
