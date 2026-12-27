# Giro 3259 · PO-3486 — Ritiro: nello slalom fra i coni il corpo non scatta di lato

Trovato misurando, a 30 fotogrammi al secondo, bacino, testa, mani e piedi di tutti i corpi in nove scene del ritiro.

## Causa

Il percorso dello slalom aveva due scalini di 75 cm (all'entrata e all'uscita): la curva addolcita del giro 2834 li
spezzava in passi da 16 cm, e finiva di colpo dove cominciava lo slalom.

## Correzione (`src/16`), rosso `__CPM_NO_G3259`

Prima del primo cono e dopo l'ultimo si corre dritti, e dalla curva allo slalom si passa in poco più di un metro.

## Prima e dopo (14 s, dieci corridori, corpi nel quadro)

| | prima | dopo |
|---|---|---|
| scatto del bacino in un fotogramma, il peggiore | 16,4 cm | 3,4 cm |
| distanza minima del bacino da un cono | 72 cm | 71 cm |

Le altre scene misurate (arrivo, scatti, stretching, riposo, mister, tifosi, corsa) non hanno scatti di bacino o testa oltre
5 cm; nei tiri ci sono quelli del portiere che si tuffa (10,5), nella partitella 7,6 della testa.

## Controlli

Nuovo `npm run coni-3259` (circa 30 s, verde e rosso).
Verdi: passo-ritiro-2834, ritiro-1905, ritiro-518, ritiro-corpi-2221, mappa-unica.
Non girati: gate, partita-vera, sentinelle, spalle-146, pelle-240, career-critical.
