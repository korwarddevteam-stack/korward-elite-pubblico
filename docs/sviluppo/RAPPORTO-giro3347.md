# Giro 3347 · PO-3574 — Saltato dall'avversario, l'eroe si gira e lo rincorre subito

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili […] possono diventare ancora più naturali» e «la preparazione dei gesti in generale».

**Difetto** (partite vere, seme 471 az. 1, 473 az. 1, 468 az. 3; già visto al seme 449): intervento in piedi perso, l'avversario passa a circa 0,53 s e l'eroe resta piantato a braccia aperte fino a 1,06 s; corre solo da 1,2 s, sotto i 7 u/s.
Tre cause: il punto della rincorsa («2,5 u dietro a chi ha il pallone») cadeva alle spalle dell'eroe finché l'avversario era vicino; il bersaglio lo raggiungeva in ritardo (media mobile); la posa dell'intervento restava montata.

**Correzione** (`src/12`, blocco della rincorsa del giro 1495 e canale dei gesti dell'eroe): con l'avversario entro 5,5 u si corre verso il pallone, di lato a chi lo porta; bersaglio diretto; la posa in piedi (`…582`) si scioglie quando parte la rincorsa; limite della rincorsa da 7 a 12 u (a 7 si fermava a metà scena con le mani in testa). La scivolata non cambia. Esito, probabilità e durata non cambiano.

**Misura** (strada dell'eroe, prima → dopo):

| Seme | fra 0,6 e 1,2 s | fra 0,6 e 2,1 s | velocità massima |
|---|---|---|---|
| 473 az. 1 | 0,47 → 3,34 u | 5,1 → 9,3 u | 7,0 → 8,7 u/s |
| 468 az. 3 | 0,45 → 3,16 u | 5,6 → 11,1 u | 7,1 → 9,2 u/s |

Prima e dopo guardati anche con l'inquadratura del telefono (384×758): l'eroe resta accanto all'avversario invece di rimanere fermo sullo sfondo.

**Guardiano**: `npm run battuto-parte-3347` (verde + rosso `__CPM_NO_G3347`, ~3 min).

**Adeguati**: `rincorsa-2638` e `contrasto-perso-2761`, il braccio rosso spegne anche il 3347 (la rincorsa nuova da sola lo avvicinava al verde); il braccio verde gira col 3347 acceso.

**Verdi**: battuto-parte-3347, inseguimento-1495, rincorsa-2638, contrasto-perso-2761, affondo-2335, difesa-persa-1975, guardia-contrasto-3297, duello-davanti-2495, contrasto-terra-3202, anticipo-riparte-3293, test:logic, mappa-unica.

**Non girati**: gate completo, partita-vera, chiusura-665, contrasto-1978, coperto-2743 (rossi o instabili già prima).
