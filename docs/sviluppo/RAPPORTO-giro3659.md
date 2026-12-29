# Giro 3659 · PO-3886 — Poca memoria: visite e stadio pronti dopo la firma

Seguito del 3658. Richiesta di Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Causa
Il 3658 tiene viva una sola scena. Nel trasferimento le scene arrivano una dietro l'altra, senza Home in mezzo: visite mediche e arrivo allo stadio restavano freddi. Trovato col robot che gioca una carriera con 2 GB dichiarati (visite 4,2 s, arrivo 5,3 s).

## Correzione (src/16)
Fra 2 e 4 GB dichiarati il seguito si monta sotto la scena che si guarda: visite sotto la firma, stadio sotto le visite. Sempre uno solo. Rosso `window.__CPM_NO_G3659`.

## Prima e dopo (2 GB dichiarati, processore x2, ogni scena guardata circa 10 s)
| | Prima | Dopo |
|---|---|---|
| dalla fine della firma alle visite | 5,84 s | 0,32 s |
| dalla fine delle visite allo stadio | 6,44 s | 0,27 s |
| memoria del codice, massimo | 225 MB | 240 MB |
| tele insieme, massimo | 1 | 2 |

Chi salta la firma prima di circa 10 s aspetta ancora una parte del montaggio.

## Guardiano
`npm run seguito-3659`: è `pronta-3548` con `CPM_GB=2`, verde e rosso.

## Non verificato
Nessun telefono vero da 2-3 GB. Gate, partita-vera, sentinelle e career-critical li gira il treno.
