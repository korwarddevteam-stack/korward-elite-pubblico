# Giro 1087 · PO-1318 (provvisorio) · tifosi-1029 rosso

Voce: rosso `tifosi-1029` dal collaudo 1057 («A immagini 18 > 14»), parata col pullman, 72 tifosi in tuta.

## Causa misurata
- Scomposizione delle trame 512 dei tifosi: HyperShirt 6 · HyperLegLeft 6 · HyperLegRight 6 = 18.
- Dal giro 1049 (PO-1251) la scarpa delle gambe si prende dalle ossa del piede: `_trama573` (src/12) mette nella
  chiave la geometria della gamba, quindi gamba sinistra e destra hanno ciascuna la sua trama (prima erano una).
  Il guardiano dei tifosi era tarato prima del 1049.

## Correzione (src/12)
- `_vesti573` raccoglie le due gambe del corpo (stessa trama sorgente, presa PRIMA di sostituire i materiali) e le passa
  insieme a `_trama573`: una sola trama per coppia di colori, con le scarpe di ENTRAMBE le gambe dalle ossa dei piedi
  (zona unita). La chiave usa la geometria originale (`geo581`), non quella allargata a pantalone.
- Rosso `__CPM_NO_G1087`: una trama per gamba come prima.

## Misure
- tifosi-1029: verde 12 immagini (6 maglie), rosso 1029K 40, rosso 1087 18 → VERDE.
- Confronto pixel per pixel prima/dopo (sonda locale): i texel usati da ciascuna gamba cambiati sono 256 (sx) e 949 (dx)
  su ~180.000, TUTTI su vertici guidati dalle ossa del piede (foot/ball): cambia solo il bordo della scarpa, niente sul
  ginocchio (non ritorna la chiazza del PO-1251).
- infermiera-1049 VERDE (gambe dal rovescio 0, braccio senza pelle) con rosso visto; test:logic 51/51. pelle-240 NON giudicato (oltre i 400 s della sessione, lasciato al treno): non tocca le gambe dei tifosi.

## Guardiano
- `tifosi-1029.mjs`: nuovo braccio rosso `__CPM_NO_G1087` (deve tornare > 14).

## Memoria
- 6 trame 512 in meno (+ 6 maschere) nella parata: circa 1,6 Mpx di canvas in meno.
