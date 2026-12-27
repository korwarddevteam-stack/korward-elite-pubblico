# Giro 3168 (PO-3395): passaggio sbagliato, la camera resta sull'azione

Antonio, 27/12: «non far vedere spesso il viso dell'eroe, cura le scene 3d».

**Difetto** (partita vera, seme 422, quarto momento, «Il compagno non ci arriva»): la camera girava attorno all'eroe e restavano lui fermo, il prato e le panchine.

**Correzione** (`src/12-three-match-view.jsx`, regola del 2970): passaggio o cross troppo lungo, fuori misura o respinto, la camera resta dietro l'eroe verso la porta. Tiri e fuorigioco non cambiano.

**Misura**: sguardo verso la porta in 21 campioni su 21 (prima 14).

**Guardiano**: `npm run passaggio-lungo-3168` (rosso `__CPM_NO_G3168`).
**Prove verdi**: intercetto-porta-2970, tiro-perso-3122, parato-porta-3159, compagno-1807.

Durata e probabilita' invariate. Non girati: mappa intera e catena notte.
