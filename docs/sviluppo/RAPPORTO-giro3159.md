# Giro 3159 (PO-3386): assist parato, si resta sulla porta

Antonio, 27/12: «non far vedere spesso il viso dell'eroe, cura le scene 3d».

**Difetto** (partita vera, seme 417, sesto momento, 87', 0-1): THORNTON tira, il portiere para, il pallone respinto esce dal quadro e resta solo il portiere. Poi stacco nero e per l'ultimo secondo l'eroe di faccia, fermo, con le panchine dietro.

**Causa**: i giri 2178 e 3156 avevano tolto il ritorno sull'eroe solo nei momenti normali; in quelli che contano restava. Lo stringere sul portiere (giro 948/1807) guardava solo lui.

**Correzione** (`src/12-three-match-view.jsx`):
- assist o cross parato: niente stacco sull'eroe anche nei momenti che contano (`_cn59`, `A.t`/`A.tt` del blocco 1807). Se il tiro del compagno esce o prende il palo lo stacco resta (giro 2179), ma da dietro l'eroe verso la porta;
- dopo la parata lo sguardo sta a meta' fra portiere e pallone respinto e l'ottica si apre quanto serve, fino a quella normale. Vale in tutti i momenti.

Durata e probabilita' invariate.

**Misura** (ultimi 9 campioni, camera disegnata): pallone nel quadro 0 su 9 prima, 9 su 9 dopo; stacco presente prima, assente dopo.

**Guardiano**: `npm run parato-porta-3159` (verde e rosso `__CPM_NO_G3159`).

**Prove**: cross-finale-1802 misurava la vecchia scelta sul cross parato, ora gira col 3159 spento nei due bracci. palo-compagno-2273 era rosso anche senza questo giro (ripresa troppo corta dopo il rimbalzo): riparato.
