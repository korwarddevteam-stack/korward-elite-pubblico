# Giro 3984 · PO-4211 — il pugno non attraversa la maglia in mano

Antonio 30/12: «Occhio che nello scambio delle maglie il pugno dell'eroe entra attraverso la maglia che ha scambiato.»

## Causa misurata
Chi tiene la maglia la stringe con il pugno davanti al petto e l'avambraccio corre lungo il colletto: la spalla e la manica
oltre il pugno stanno dentro o lungo l'avambraccio. Testimone nuovo `__CPM_PUGNO3984` (src/12, solo collaudo): per ogni maglia
in mano, quanto braccio (avambraccio, mano, nocche) passa oltre la tela, esclusa la stoffa entro 7 cm dalla presa e i
fotogrammi con le braccia nelle maniche. Prima (`__CPM_NO_G3984`): maglia dell'eroe passata per 0,60 s di fila fino a 24 cm.
Il difetto non dipende dalle braccia nuove della 828: con `__CPM_NO_G3960` i numeri sono uguali.

## Correzione
`_davanti3984` (src/12): fuori dal pugno la stoffa si sposta di 8,5 cm dalla parte opposta al gomito della mano che la tiene
(rampa dolce da 3,5 cm dalla presa, si spegne mentre si infila); il verso resta finche' l'offset non torna a zero.
Dopo: nessun tratto oltre 0,2 s; restano lampi di 1-3 fotogrammi e uno di 0,18 s sull'orlo della manica mentre la maglia
cambia mano (in foto la mano stringe la manica).

## Guardiano
`scambio-3940` voce P (oltre 4 cm per al massimo 0,2 s di fila e il 6% dei fotogrammi), braccio `rosso3984` con
`__CPM_NO_G3984` che deve cadere in P. Sonda `misura-3984.mjs`. Viste vicine nuove in `abbraccio-3323-foto.mjs`.
Verdi: scambio-3940 (tre bracci), scambio-1025, scambio-1031, abbraccio-3323, spalle-146. Rossi anche su main 828, non
dipendono da qui: braccia-1580 (un gomito di lato), braccia-sempre-3199 (xinv Marco Ferrante). Non girati gate e partita-vera.
Video: /mnt/project-files/giri/3323/pugno-maglia-prima-dopo.mp4
