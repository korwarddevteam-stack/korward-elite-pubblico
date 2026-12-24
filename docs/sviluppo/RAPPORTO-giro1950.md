# Giro 1950 (PO-2177) — i corpi nascosti non si ricalcolano a ogni fotogramma

Richiesta di Antonio, 24/12 11:39: «Spingi anche sul miglioramento delle prestazioni!» (thread «Rendere più fluida la partita»).

## Misura (sonda `tests/visual/profilo-1950.mjs`)
Partita vera, corpi accesi, 412x915, notte, coda delle teste vuota, highlight gi50; profilo CPU a processore x4.
Il banco non ha scheda grafica: vale solo il **JavaScript per fotogramma**, il «disegno software» no. Il JS del banco è rumoroso:
i confronti sono sempre nella stessa corsa, verde contro rosso.

- La scena della partita ha **13.504 oggetti**, se ne vedono **1.183**.
- 285 figli diretti della scena, **145 nascosti** a ogni fotogramma (corpi di riserva, 20 bambini, comparse: 85-253 ossa l'uno).
- three ricalcola le posizioni di TUTTI dentro `render` (`scene.updateMatrixWorld`): `updateMatrix` + `updateMatrixWorld` +
  `multiplyMatrices` erano le prime voci del profilo (~10 ms su 46 per fotogramma).

## Correzione (src/12, `_aggiorna1950` dentro `_disegna1525`)
Prima del disegno il ricalcolo si fa a mano: i figli visibili come prima; quelli nascosti solo nella loro matrice, coi discendenti
fermi e segnati da ricalcolare. Il fotogramma in cui ricompaiono three li rifà tutti. Chi misura un corpo nascosto chiama già
`updateMatrixWorld(true)` da sé (182 chiamate in src/12). Rosso `__CPM_NO_G1950`, testimone `__CPM_W1950`.

| CPU x4, stessa corsa | ciclo JS mediana | 90° | JS per fotogramma |
|---|---|---|---|
| scelta, ricalcolo completo (rosso) | 37,9 ms | 50,9 ms | 51,6 ms |
| scelta, corretto | 27,1 ms | 36,9 ms | 40,1 ms |
| conclusione, rosso | 41,2 ms | 63,7 ms | 60,6 ms |
| conclusione, corretto | 27,3 ms | 39,5 ms | 40,2 ms |

Fotogrammi in 6 s di scelta: 62 → 73 (sul banco).

## Guardiano `npm run nascosti-1950` (verde + rosso)
Fotogramma fermo in scelta di gi50: A almeno 10 gruppi saltati; B le matrici di mondo dei 1.180 oggetti visibili identiche a un
ricalcolo forzato (scarto 0) e l'immagine diversa meno del rumore fra due fotogrammi fermi (0,32% contro 0,60%); C un gruppo di prova
nascosto, mosso mentre è nascosto e poi mostrato, ha le matrici giuste subito (scarto 0). Rosso `CPM_ROSSO1950=1`: A boccia.

## Non toccato
Grafica, clip, LOD, cottura delle teste (escluse da Antonio il 13/12 cache 48→28 e Worker), memoria (thread calciatori da vicino),
avvio degli highlight e compilazioni (thread «Rendere il gioco più rapido», giro 1637).
