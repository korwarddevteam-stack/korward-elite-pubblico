# Giri 3855-3856 (PO-4082, PO-4083): «Scatta e tira» scatta davvero

## 3855, il gioco
«Sprint e tiro», «Scatta e tira», «Accelera e batti il portiere» (14 azioni: gi20, 22, 23, 24, 38, 47, 59, 99, 121, 141, 144, 147, 154, 166)
usavano la regia del tiro dal limite: l'eroe faceva 0,2-1,4 u e calciava quasi da fermo da circa 30 m.
Ora usano la conduzione: corre col pallone e poi calcia.

| | prima | ora |
|---|---|---|
| corsa col pallone | 0,2-1,4 u | 6,6-19,6 u |
| distanza del calcio (partenza a centrocampo offensivo) | 29-30 u | 19-20,5 u |

Misurato anche su tiro parato, fuori e murato. Quattro azioni (gi24, 38, 141, 154) non hanno la parola «tiro» nell'etichetta: senza la seconda
parte della correzione (`_tiro242`) la parata diventava un contrasto perso. Probabilità ed esiti non cambiano.
Rosso `__CPM_NO_G3855`, guardiano `scatto-tira-3855` (verde: corsa 6,9-13,4 u; rosso: 1,3 u). `backbone-baseline.json` rigenerata: 14 scene, solo EDGE_SHOT → BALL_CARRY.

## 3856, solo prove
- `portiere-lato-2867`: il tiro parte dal lato opposto al cross, una volta per lato; verde 1,32, rosso 3,80 (prima 1,0 contro 1,2-1,5).
- `lettori-962`: i tre «lettori nuovi» sono lo scrittore del giro 2199, censiti (48).
- `corsa-doppia-1722`: il rosso deve superare lo stesso limite del verde (11,5) e di almeno 2,5 u/s la stessa scena.
- `film-1700`: `CPM_POS` accetta un punto per scena, separati da «;».

Aperto: `perde-palla-1594`, il braccio rosso `__CPM_NO_G3431` non mostra più il difetto (chi ha perso il pallone passa a 6,6 u dall'eroe): intervento difensivo dell'eroe, passato a chi ci lavora.
