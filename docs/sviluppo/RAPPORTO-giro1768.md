# Giro 1768 · PO-1995: nella serie dei rigori ogni tiro ha la sua mira e il portiere il suo tuffo

**Nota di versione.** Nella serie dei rigori i tiri vanno in punti diversi della porta, il portiere non fa più sempre lo stesso tuffo e sul tiro centrale prende il pallone in piedi.

**Misurato** (serie finale e rigori di sola visione, telefono 384x758, fotogramma per fotogramma):
- tre soli punti d'arrivo (z 0,35 e 2,65 per lato, due quote) e un solo tuffo (2,5 u): cinque rigori di fila erano la stessa scena;
- nella serie provata sei rigori di fila dallo stesso lato. Il sorteggio è onesto (ripetizione 33 %), è la varietà che manca;
- tiro centrale parato: il portiere si buttava di lato sul posto (bacino a 0,15 u, pallone a 4 u dalle mani);
- il tiro fuori «alto» passava a 1,85 u, cioè sotto la traversa.

**Correzione.** `src/12` `mira1768`: mira, quota e tuffo dall'impronta rimescolata del rigore. Gol nell'angolo: il portiere a volte indovina il lato ma resta corto.
Tiro centrale parato: presa al petto del giro 1410, pallone in mano (presa 1022) fino al rigore dopo. Tiro alto: sopra la traversa, dietro i cartelloni.
`src/15`: mai tre rigori di fila dallo stesso lato. Esiti, sorteggio, tempi e probabilità invariati (il guardiano confronta gli esiti dei due bracci).

**Guardato senza trovare difetti.** Passaggio al tiratore successivo: stacco di mezzo secondo, pallone, rigorista e portiere già a posto.

**Guardiano.** `npm run mira-rigori-1768`, rosso `__CPM_NO_G1768`.
**Non coperto.** Il ripiego 2D della serie mostra ancora tre punti fissi.

**Unione con main (24/12).** Le parate di lato usano la presa con le mani del giro 1685, con la mira del 1768. Il tiro centrale resta la presa in piedi:
nel volo le mani vanno incontro al pallone (0,27 u al contatto, prima 0,47). Firma del gancio come su main: `__CPM_VIS204_FORCE(esito, lato, alto, eroe)`.
