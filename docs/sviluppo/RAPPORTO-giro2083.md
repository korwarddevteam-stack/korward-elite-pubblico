# Giro 2083 · PO-2310 · vista libera sul compagno che riceve il tuo pallone

Voce nuova: «Quando la camera va sul compagno (cross o tiro dopo il tuo passaggio) nessun giocatore copre l'obiettivo».

**Misura.** 15 azioni riuscite forzate a passo fisso (384x758, corpi accesi): in 4 (gi84, gi102 cross; gi26, gi118 tiro del compagno) un giocatore che non c'entrava stava nel quadro a 3,3-4,5 u dalla camera, per 4-24 fotogrammi. Chi passa cambia da una corsa all'altra.

**Correzione** (src/12, rosso `__CPM_NO_G2083`). Nei primi 6,5 u davanti all'obiettivo restano solo eroe, chi riceve, portiere e chi e' a un passo dal pallone; gli altri si trovano fuori dal cono dell'immagine gia' al taglio, a nero pieno, e poi escono di lato (tetto 9 u/s). Nessun disegno in piu'.

**Dopo:** gi84 0, gi26 0, gi102 2, gi118 0 fotogrammi. Nelle foto normali la differenza e' piccola: il difetto era raro e casuale.

**Guardiano** `npm run vista-compagno-2083` (passante provocato con `__CPM_OST2083`): verde 11-13, 3, 3 · rosso 26-27, 47, 39. 3 corse su 3.
La sonda film-1700 ora porta anche la direzione dello sguardo e lo stacco in corso (`dir`, `st`).

**Rigirati verdi:** cross-vicino-1808, compagno-1807, cross-finale-1802, ritmo-1979, cross-area-1281, occasione-2082, finale-1801, test:logic, mappa-unica. Gate completo non girato da qui (lo copre il treno).
