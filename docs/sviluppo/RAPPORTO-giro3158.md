# Giro 3158 (PO-3385): pallone rubato e tenuto al piede, la camera resta dietro l'eroe

Antonio, 27/12: «non far vedere spesso il viso dell'eroe, cura le scene 3d».

**Difetto** (partita vera, seme 414, primo momento, Attaccante, notte): a contrasto vinto, con l'eroe che riparte palla al piede, la camera gli girava attorno di circa 100 gradi. Per l'ultimo secondo si vedevano lui di faccia, il prato e la tribuna laterale.

**Causa**: la regola del giro 2783 (camera davanti all'eroe) valeva ancora nei momenti normali quando il pallone restava entro 2,5 u; il 3156 l'aveva tolta solo col pallone lontano.

**Correzione** (`src/12-three-match-view.jsx`, blocco O9): nei momenti normali il finale del recupero resta sempre dietro l'eroe verso la porta (`O9.g06`). Nei momenti che contano resta il 2783. Durata e probabilita' invariate.

**Misura** (angolo fra lo sguardo e la direzione della porta, ultimi 6 campioni): prima 52, 75, 99, 116, 124, 127 gradi; dopo 19, 16, 14, 13, 12, 12.

**Guardiano**: `npm run recupero-dietro-3158` (verde e rosso `__CPM_NO_G3158`).

**Girati verdi**: recupero-dietro-3158, recupero-viso-2783, contrasto-perso-2761, lato-libero-2746, finale-gira-2972, mappa-unica. **Non girati**: gate completo, catena notte.
