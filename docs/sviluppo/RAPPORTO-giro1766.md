# Giro 1766 · PO-1993: la camera segue la punizione del compagno

**Nota di versione.** Quando un compagno calcia una punizione, dopo il tiro la camera stringe sulla porta: parata, gol e tiro fuori si vedono bene.

**Misura** (scena di sola visione, telefono 384x758). La camera era ferma per tutta la scena: porta larga 41-45% dello schermo, portiere di pochi pixel.

**Correzione.** `src/12`: dal calcio, in 0,7 s, l'ottica si stringe sulla porta e lo sguardo accompagna il pallone di lato. Sulla barriera colpita resta ferma.
Chi calcia resta nel quadro con la sua reazione. `src/15`: la scheda di attesa del caricamento non copre più la porta se la scena si apre appena parte la partita
(visto solo sul banco). Esiti e probabilità non cambiano.

**Guardiano.** `npm run punizione-camera-1766`: verde porta x1,57 (parata), x1,55 (gol), x1,37 (fuori), pallone sempre nel quadro; rosso `__CPM_NO_G1766` x1,00.
Durante la prova il guardiano ha trovato la respinta di lato fuori quadro in 33 fotogrammi su 94: corretto prima della consegna.
