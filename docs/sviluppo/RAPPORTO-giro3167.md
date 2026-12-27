# Giro 3167 (PO-3394): esultanza, niente avversario davanti alla camera

Antonio, 27/12: «non far vedere spesso il viso dell'eroe, cura le scene 3d».

**Difetto** (partita vera, seme 419, quinto momento, gol del 2-2): per un secondo un avversario a 3-4 u dalla camera stava tagliato sul bordo destro, piu' grande dell'eroe che esulta.

**Correzione** (`src/12-three-match-view.jsx`): nell'esultanza larga gli avversari sotto 4,6 u dall'obiettivo non si disegnano (era 3).

**Misura**: avversario piu' vicino nel quadro 3,0 u prima (40 fotogrammi su 157 sotto 4,5), 4,6 u dopo.

**Guardiano**: `npm run festa-avversario-3167` (rosso `__CPM_NO_G3167`).

Durata e probabilita' invariate. Non girati: mappa intera e catena notte.
