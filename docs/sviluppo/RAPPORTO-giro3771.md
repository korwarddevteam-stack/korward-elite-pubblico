# Giro 3771 · PO-3998 — su PC la partita sta tutta nella finestra

Richiesta di Antonio, 29/12 18:28 di Roma, dalla 7.999.810 installata su PC: «la schermata è tagliata».

## Causa misurata
Da PC (`_pc3048`) la scheda della partita era alta `100vh`. Nei provini sopra di lei c'è la striscia «Provino 1/3», alta 37 px: gli ultimi 37 px finivano
oltre il bordo a ogni misura (1913x1102: fondo 1139 · 1536x784: 821 · 1280x640: 677), all'ingresso, nel 2D, nei momenti salienti e nelle azioni 3D.
In carriera la striscia non c'è e il taglio neppure. A destra niente esce dalla finestra: non riprodotto.

## Cosa cambia (solo `src/15`)
- La scheda riempie il contenitore invece di `100vh` (`_riempi3771`), da PC. Sotto 1100x600 col mouse si stringe se non c'è posto.
- Nell'attesa dell'azione il pannello delle statistiche non viene più disegnato due volte (una copia traspariva dietro la fascia «Momenti salienti»).
- Cronaca da PC in ordine di minuto: una riga rimasta in coda dietro una scheda (giro 618) entrava in cima col suo minuto vecchio.
Rosso di tutto: `__CPM_NO_G3771`.

## Cosa non cambia
Telefono in verticale (384x758) e di traverso (844x390): stessi riquadri con e senza interruttore. Motore, testi, salvataggi: non toccati.

## Controlli
Guardiano `npm run finestra-pc-3771`: verde a 1913x1102, 1920x1000, 1536x784, 1280x640, 1093x534 e sui due telefoni; il rosso cade su A, B e C.
Verdi: largo-3048 (partita di carriera su PC, verde e rosso), griglia-mobile, design-system, test:logic, save-compat, career-critical, mappa-unica, pc-tablet-292 (braccio verde 19 su 19).
Non conclusi nella sessione: il braccio rosso di pc-tablet-292 (interrotto dal limite di 10 minuti) e le 17 sentinelle: li gira il treno.

## Limiti
Banco Chromium headless: non è la finestra installata di Windows. La mappa intera non è stata girata nella sessione: la gira il treno.
