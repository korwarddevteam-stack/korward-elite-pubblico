# Giro 3166 (PO-3393): gol del compagno, si resta su chi ha segnato

Antonio, 27/12: «non far vedere spesso il viso dell'eroe, cura le scene 3d».

**Difetto** (partita vera, seme 420, quinto momento, filtrante e gol): 1,1 s dopo il gol stacco nero, poi l'eroe fermo in piedi, di fronte, fino a fine scena.

**Correzione** (`src/12-three-match-view.jsx`): nei momenti normali, dopo un passaggio vincente, niente stacco: si resta su chi ha segnato ed esulta, con la porta davanti. Nei momenti che contano e dopo un cross resta il finale di prima (li' la camera e' piu' alta e lontana: provato, si vedeva quasi solo prato).

**Misura**: stacco presente prima, assente dopo; porta davanti in 15 campioni su 15 (prima 6).

**Guardiano**: `npm run assist-marcatore-3166` (rosso `__CPM_NO_G3166`).
**Prove verdi**: gol-compagno-2779, pallone-vista-2084, finale-1801, esulta-compagno-1995, tiro-compagno-2721, marcatore-rete-3155, assist-subito-2203.
**Riparato**: compagno-1807 (misurava ancora il ritorno sull'eroe tolto dal 3159).

Durata e probabilita' invariate. Non girati: mappa intera e catena notte.
