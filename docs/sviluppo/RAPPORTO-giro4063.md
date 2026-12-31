# Giro 4063 · PO-4290 · Esultanza: la bachata

**Richiesta (Antonio, 31/12/2026):** «Aggiungi se puoi nuove esultanze, ad esempio l'attaccante che balla bachata […] oppure l'attaccante che si toglie la maglia, oppure l'esultanza alla Ravanelli, oppure il trenino».

**Cosa vede il giocatore.** Dopo un gol importante l'eroe balla la bachata: tre passi e tocco d'anca a destra e a sinistra, un giro su se stesso, chiusura a braccia aperte; due compagni ballano con lui.

**Come è fatto.** `src/12`, blocco `ESU4063-INIZIO…FINE` (`BACHATA4063`, `_ballo4063`, `_bracci4063`): passi scritti come impronte sul prato, gambe e mani arrivano ai punti con due ossa. Voce `bachata` in `CELEBRATIONS` (`src/11`) con `raro:1`: fuori dalla pesca normale. `esultanzaRara4063` (`src/11`) + pesca in `src/15`: solo nei gol importanti, di rado, mai la stessa due volte di fila; spenta sotto `?cpmtest=1` (si accende con `__CPM_ESU4063`).

**Regola per tutte e quattro:** `_mano4063` ferma il palmo dove l'avambraccio non puo' girare oltre (66 gradi per parte).

**Misura.** Guardiano `npm run esultanza-bachata-4063`: braccia fuori dai limiti 0% su 1.398, piede d'appoggio al massimo 1,2 centesimi di unita' di scena fra due fotogrammi (limite 2), durata 7,8 s, 2 compagni. Rosso `__CPM_NO_G4063`: 0 fotogrammi del numero.


**Secondo passaggio (Antonio, 31/12 21:28: «migliora i gesti dell'esultanza, sono poco naturali»).** Mani e piedi arrivavano ai punti giusti ma il corpo stava fermo: aggiunto a tutte e quattro lo strato `T.vivo` (bacino, anche, busto, testa e ginocchia seguono il passo). Il piede d'appoggio mancava l'impronta di 3 centesimi durante il giro perche' le ossa cambiano misura girando (larghezze diverse dalle altezze): `_gamba4063` ora si ripete tre volte.
