# Giro 2200 · PO-2427 — nel gioco fluido nemmeno il pallone ridisegna l'interfaccia della partita

**Causa misurata.** Dopo il giro 2199 la prima sorgente di disegni di LiveMatch nel gioco fluido era lo specchio del pallone del
motore (`setBallPos` nel battito, ~3 chiamate al secondo). Il pallone a schermo lo disegna il campo 2D dal motore; `ballPos` lo
legge solo il 3D sospeso (`ballX/ballY`).

**Correzione (src/15).** Nel gioco fluido `setBallPos` tiene il valore e lo stato lo riceve con le posizioni del 2199 (a ogni
minuto e a ogni cambio di fase). Rosso `__CPM_NO_G2200` (solo il pallone torna come prima).
⚠️ **Il riferimento si aggiorna dopo il codice in corso** (`queueMicrotask`), come faceva il disegno di React: la prima stesura lo
aggiornava subito e la cronaca cambiava dal 36' (misurato confrontando riga per riga con la 2198: partita diversa, pur
deterministica). Con l'aggiornamento differito: 64 righe su 64 identiche alla 2198 (la 2199 era già identica).
Anche i tre specchi (`matchPlayersRef`, `pPosRef`, `ballPosRef`) non tornano più indietro quando lo stato appena consegnato è più
vecchio del riferimento (prima stesura: match-sequence rosso dal 33', 35% di prefisso).

**Misure (partita vera, banco senza GPU: indicativo).** Disegni di LiveMatch al secondo 9,7 → 2,5 (mediane, finestre alternate).
JS a CPU x4: script 167 → 141 ms/s (-16%), filo intero 903 → 852 ms/s.
replay verde · partita-vera verde 12/12 · match-sequence verde 65/65 nei tre confronti · ridisegni-2199 verde.

**Guardiano.** `npm run ridisegni-2200`: verde ≤ 4 disegni al secondo, rosso con mediana ≥ verde + 1,5, più highlight aperto e
chiuso senza errori. Corsa: verde 2,7/2,2/2,2/2,5 · rosso 5,2/12,0/9,7/6,7. Riga in ci-runner, mappa-unica verde.
