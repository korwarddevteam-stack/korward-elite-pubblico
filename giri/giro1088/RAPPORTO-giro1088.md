# Giro 1088 · PO-1319 (provvisorio) · tocco-213 rosso su main

## Causa misurata
- Sul telefono emulato (375x667) l'offerta «Scegli club» che la sonda sceglie (l'ultimo «Scegli →» della lista) ha il bordo
  alto a y 672: è fuori dallo schermo. `elementFromPoint` al suo centro non trova niente, nessun punto d'area colpisce il
  tasto e il tocco CDP cade fuori schermo: «ritardo>100 SENZA riscontro», click 0.
- Il gioco funziona: la lista scorre e, portato in vista, il tasto risponde (riscontro 24 ms, effetto 243 ms, rotellina 124 ms).
  Il difetto è dello strumento, non del gioco.

## Correzione (solo strumento)
- `tests/visual/lib/tocco-213.mjs` (ARMA): se il tasto è fuori dallo schermo lo si porta al centro con `scrollIntoView`
  prima di misurare, come farebbe il dito scorrendo. Nessuna soglia cambiata, nessun codice di gioco.

## Misure
- Sonda `misura-213` gruppo offerte, tel: verde riscontro 24 · effetto 243; rosso `__CPM_NO_G213` riscontro null
  («ritardo>100 SENZA riscontro»), quindi il rosso resta visibile.
- `npm run tocco-213` intero: VERDE promosso, ROSSO bocciato come deve → «✓ tocco-213 VERDE».

## Nota di processo
- Durante il giro ho fermato una mia sonda lanciata per sbaglio con tutti i gruppi usando `pkill -f` sul suo comando, invece
  del PID: era solo mia, ma la regola chiede il PID. Lo dichiaro.
