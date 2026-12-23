# Giro 1418 · PO-1645 — il recupero delle giornate si fa a pezzi: pagina viva, salvataggio identico

**Voce (blocco 1415-1424, coordinatore 23/12):** all'apertura di una carriera con giornate da recuperare (salvataggio S.12: 7
giornate) il giro 1335 gioca le 7 partite una volta sola, ma tutte nello stesso compito: pagina ferma ~3,5-4,4 s a CPU x4.

## Cosa cambia
- **src/09**: il calcolo (`_recupera1335`) diventa il generatore `_recupera1418g`, che si ferma dopo ogni partita simulata. La versione
  sincrona lo esegue tutto di fila (stesso codice di prima); `recuperaAPezzi1418` lo fa avanzare una partita per `setTimeout(0)` e mette
  il risultato nella memoria del giro 1335 per lo stesso oggetto.
- **src/18**: `_recupero1335` usa il recupero a pezzi; a fine calcolo `setPlayer` ritrova il risultato per lo stesso oggetto (nessuna
  partita rigiocata). Se nel frattempo lo stato è cambiato, il calcolo si scarta e l'effetto riparte sullo stato nuovo (per questo il
  conto delle partite simulate sale a 8-9: un riavvio iniziale, misurato). Testimone `window.__CPM_REC1418` (1 = in corso).
- Stesso codice, stesso ordine, stessi semi: stesso calendario e stessa classifica.

## Misura (CPU x4, salvataggio S.12, pagina nuova, dall'apertura della carriera)
| | partite per compito | compiti lunghi (ms) |
|---|---|---|
| prima (`__CPM_NO_G1418`) | 7 | 3.527-4.422 · 700-1.284 · 300 |
| dopo | 1 | 657-1.155 · 523-1.014 (gli altri compiti dell'apertura) |
Calendario e classifica salvati: identici nei due bracci (3 ripetizioni).

## Guardiano `npm run recupero-1418`
Due pagine (verde e rosso `__CPM_NO_G1418`), CPU x4: verde al massimo 1 partita per compito e 7-14 in tutto, rosso ≥ 4 in un compito,
calendario e classifica identici. Rosso `CPM_ROSSO1418=1` → ❌ verificato.

**Sonde riallineate (strumento, non gioco):**
- `recupero-1335` giudica il «una volta sola» del 1335: gira con `__CPM_NO_G1418` in entrambi i bracci (a pezzi un cambio di stato fa
  ripartire il calcolo, e lo misura recupero-1418). Verde e rosso come prima (7 / 28).
- `playing-mdref` (career-critical) fotografava il salvataggio 1,2 s dopo «Continua», col recupero di 10 giornate ancora in corso
  («0 → 10»): ora aspetta `__CPM_REC1418 !== 1` e il salvataggio. career-critical verde intero.

**Altri controlli:** recupero-103 verde, salvataggio-321 verde (verde + rosso), save-compat 15/15, test:logic verde, mappa-unica verde
(righe src/09 e src/18).

**Da sapere:** nei ~1-2 s del recupero (x1; ~4 s a x4) la Home mostra calendario e classifica di prima; se si avvia una partita in quel
momento, il recupero riparte sullo stato nuovo e si applica dopo (il risultato non dipende dall'ordine: giornate e semi sono per settimana).
