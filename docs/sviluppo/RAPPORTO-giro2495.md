# Giro 2495 — duello perso, l'avversario davanti alla camera

Voce nuova (PO-2722).

**Difetto.** Dopo un dribbling perso l'eroe rincorre chi gli ha tolto il pallone. La camera del finale si mette «davanti all'eroe», cioe' proprio dove corre l'avversario, e girando gli passava alle spalle: lui alto mezzo schermo, sopra l'eroe. Visto in partita vera (seme 150, highlight 4, 0,3 s). Segnalato dal thread degli abbracci su un altro seme.

**Correzione** (`src/12`, finale 1800/1803, ramo delle azioni fallite). Nella scelta del lato un posto vale come coperto anche se per arrivarci la camera deve scavalcare chi ha il pallone, o se si fermerebbe dietro di lui; scelto un lato, 0,6 s senza ripensarci. Costo: un giro sui giocatori per fotogramma, solo nel finale fallito. Rosso `__CPM_NO_G2495`.

**Misura.** Fotogrammi con l'eroe coperto da chi ha il pallone: 3 corse su 3 a 0; senza correzione 2, 3, 3.
Al banco (20 scene di dribbling perso) il difetto non compare in nessuno dei due bracci, salvo 1-2 fotogrammi all'avvio su gi30 e gi120, uguali o quasi con e senza: non li risolve.

**Guardiano.** `npm run duello-davanti-2495` (partita vera, verde + rosso).
