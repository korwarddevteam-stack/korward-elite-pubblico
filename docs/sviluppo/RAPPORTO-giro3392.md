# Giro 3392 · PO-3619 — Via la fascia scura davanti a chi siede alla scrivania

**Difetto:** in ufficio una fascia scura trasparente tagliava la pancia del mister e la poltrona; più sottile anche in sala stampa e firma.
**Causa:** l'ombra sul piano (giro 1899) sta 1,8 cm sopra il legno; visto dalla camera, il suo bordo di dietro sporgeva oltre la scrivania.
**Correzione** (`src/16`, `_piano1899`): i bordi dell'ombra (8 cm dietro, 4 sugli altri lati) scendono sul legno. Rosso `__CPM_NO_G3392`.

Punti scuriti fuori dal piano, per mille dello schermo (l'ombra sul piano resta):

| scena | prima | dopo | ombra sul piano, prima | dopo |
|---|---|---|---|---|
| ufficio | 3,46 | 0,28 | 8,5 | 8,3 |
| sala stampa | 0,27 | 0,00 | 12,6 | 12,3 |
| firma | 0,33 | 0,00 | 12,3 | 12,0 |

Guardiano `npm run fascia-scrivania-3392` (~30 s). **Verdi:** fascia-scrivania-3392, piano-1899 (due bracci), mappa-unica, check-src IDENTICO.
Non girati: gate, partita-vera, sentinelle.
