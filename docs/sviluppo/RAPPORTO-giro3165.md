# Giro 3165 (PO-3392): calcio d'angolo, l'eroe resta nel quadro mentre arriva il pallone

Antonio, 27/12: «non far vedere spesso il viso dell'eroe, cura le scene 3d».

**Difetto** (partita vera, seme 419, terzo momento, angolo per la testa dell'eroe): dopo la scelta, per mezzo secondo l'eroe era tagliato sul bordo destro, davanti a solo prato e cartelloni.

**Causa**: la camera gira dalla bandierina alla porta mentre il pallone vola. A meta' giro eroe e pallone stanno ai due lati e il quadro disegnato (blocco 96a), per tenere il pallone, spingeva l'eroe fino a 0,93 del semiquadro.

**Correzione** (`src/12-three-match-view.jsx`): su testa e tiro al volo, finche' il pallone lontano non e' arrivato, l'eroe non passa 0,6 del semiquadro, anche nello smorzamento del giro 1860.

**Misura**: 0,93 prima, 0,60 dopo.

**Guardiano**: `npm run angolo-eroe-3165` (rosso `__CPM_NO_G3165`).
**Prove verdi**: giro-cross-2277, testa-lontana-2639, attesa-testa-2719, scatto-1860.

Durata e probabilita' invariate. Non girati: mappa intera e catena notte.
