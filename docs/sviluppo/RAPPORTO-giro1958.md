# Giro 1958 · PO-2185 — gambe e braccia senza ricalcoli inutili degli antenati

Ramo `claude/project-thread-f035q9`, base main 7.999.694 (0aa41b37). Thread «Rendere più fluida la partita».

## Dove va il tempo (gi14, CPU x4, banco senza GPU: numeri indicativi)
- JS ~90-110 ms per fotogramma, disegno simulato ~90-100 ms.
- Matrici ~16 ms: `updateMatrix` ~11.000 chiamate per fotogramma. Chiamanti: `_aggiorna1950` 2.716, `_spalle146` 1.382,
  `_gamba469` 1.116, `_corrPostura23` 1.019, `_braccia1693` 643, `_qW908` 570.
- Dentro il render ~11 ms di preparazione delle chiamate (uniform e stati): 219 chiamate, ~100 sono i corpi.
- Cottura delle teste ~7 ms: esclusa (decisione di Antonio 13/12).

## Correzione
In three r128 `updateWorldMatrix(true,false)` ricalcola tutti gli antenati fino alla scena a ogni chiamata.
`_gamba469` (src/12) ora gela il bacino (genitore della coscia) per tutta la regola; `_braccia1693` gela spine_03
per i due avambracci quando entrambi gli omeri ne discendono. Il gelo riusa l'aggancio del giro 1334
(`_gel1334` su `Object3D.prototype.updateWorldMatrix`) e prima di gelare ricalcola l'antenato una volta.
Rosso `__CPM_NO_G1958`.

## Misure
- Matrici per fotogramma, stessa pagina a finestre alternate di 10 fotogrammi: 10.609 → 9.482 (-10,6%); rosso -1%.
- Profilo per funzione, gi14 CPU x4 (corse in sequenza, solo indicative): tempo delle funzioni di matrice
  scelta 16,8 → 14,8 ms, conclusione 19,2 → 16,0 ms.
- Esattezza: per ogni salto dovuto al 1958 la matrice dell'antenato si ricalcola e si confronta: 0 differenze su 8.438.
- Vicini verdi: braccia-1693, spalle-146 (verde + due rossi).

## Guardiano
`npm run gelo-1958` (verde + rosso `CPM_ROSSO1958=1`), riga src/12-13 e riga del file nella MAPPA; mappa-unica verde.

## Trovato, non toccato: il gelo del giro 1334 non e' esatto

> **Corretto dal giro 2192:** il gelo 1334 E' esatto (0 differenze contro la catena vera delle ossa). Le differenze qui sotto erano
> della sonda (ricalcolo contro un bacino riscritto dopo il gelo) e il rosso di postura-1334 era del guardiano (stato a tempo del giro 1875).
Lo stesso controllo applicato ai salti del gelo 1334 (`_corrPostura23`) trova ~9.200 differenze su 20.000,
tutte su **spine_02**, massimo 0,31; nessun gelo resta acceso fra un fotogramma e l'altro.
Lo conferma il guardiano `postura-1334`, **rosso anche su main 694 senza questo giro** (scarto ossa 2,3e-5, deve essere 0;
non e' in ROSSI-DICHIARATI). Voce nuova: rivedere il gelo 1334 su spine_02 (la postura cambia spine_02 o un suo
antenato mentre e' gelato), per un'altra sessione.
