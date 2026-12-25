# Giro 2199 · PO-2426 — nel gioco fluido le posizioni non ridisegnano l'interfaccia della partita

**Causa misurata (giro 2198).** Nel gioco fluido `_specchi898` (src/15) gira ~13 volte al secondo e a ogni passo chiamava
`setMatchPlayers` e `setPPos`: LiveMatch si ridisegnava ~16-17 volte al secondo con tutto il suo albero, mentre i giocatori
in campo li disegna il campo 2D leggendo il motore. Via libera del treno 25/12 01:07Z.

**Correzione (src/15).** Nel gioco fluido (`phase==="playing"` e 3D sospeso, `__CPM_SOSP917`) i due setter scrivono solo nei
riferimenti (`matchPlayersRef`, `pPosRef`); lo stato riceve le posizioni a ogni minuto (prima di `setClock`), a ogni cambio di
fase e di `vis204`, e quando la condizione cade. Fuori dal gioco fluido i setter sono quelli di prima.
Ritirata: `window.__CPM_NO_G2199=1` (consegna subito quanto tenuto e torna al comportamento di prima).

**Misure (partita vera, banco senza GPU: valori indicativi).**
- Disegni di LiveMatch al secondo: 16,6-17,2 → 5,6-7,6 (finestre alternate nella stessa pagina).
- JS a CPU x4 nel gioco fluido: script 231 → 183 ms/s (-21%); getBoundingClientRect 42 → 30 al secondo.
- replay verde (8 highlight) · partita-vera verde (12 bande su 12, 2 partite) · match-sequence verde (65/65 righe identiche
  in tutti e tre i confronti, fischio finale 4/4).

**Guardiano.** `npm run ridisegni-2199` (partita vera, CPU x2): A disegni di LiveMatch al secondo verde ≤ 9 e rosso
(`__CPM_NO_G2199`) ≥ 12 nella stessa corsa; B si apre un highlight, la scelta si tocca e il gioco fluido torna, zero errori.
Prima corsa: verde 5,6/6,3/7,6 · rosso 17,3/16,2/17,2 · B si/si/0. Riga in ci-runner (file + src/15), mappa-unica verde.

**Restano (voci possibili 2200-2201).** `_batt166` 3 disegni al secondo, effetto di disposizione di NomeSquadra182 a ogni disegno.
