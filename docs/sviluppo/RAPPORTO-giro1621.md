# Giro 1621 · PO-1848 — il tiro sbagliato col portiere addosso esce vicino al palo

**Cosa vede il giocatore.** Quando il portiere è uscito vicino a chi tira, il tiro fuori passa a uno o due metri dal palo. Prima
usciva a 6-8 metri, verso la bandierina.

**Misura.** Partendo da `tiri-367` rosso sul runner (pallonetto a 7,45 m): calcolo a tavolino su 24.000 tiri col portiere a 2-4 u da chi
tira, 2-4 % oltre il tetto del giro 367 (18 % sul tiro a giro), fino a 8,2 m.
**Causa.** Fra i punti «liberi dal portiere» il blocco del giro 223/367 (`src/12`) non ne trovava sotto il tetto e teneva il punto largo.
**Correzione.** Se il bersaglio supera il tetto si sceglie, sotto il tetto, il punto più lontano dal portiere (di lato oltre 1,3 u sul suo
piano e almeno 1,3 u in pianta), a parità il più vicino al palo. Dopo: 1 tiro su 24.000 oltre il tetto.
**Guardiano.** `npm run tiro-portiere-1621` (~2 min, corpi accesi): portiere messo vicino al pallone dal gancio di collaudo
`__CPM_GK1621`, quattro tiri. Verde: uscite a 1,7-1,95 m. Rosso `__CPM_NO_G1621`: 5,95-7,71 m, 4 su 4.
**Controllo corretto.** `tiri-367` punto 4 (deriva dopo il fondo): dal giro 1165 il pallone prosegue sulla sua linea fino al cartellone,
quindi la deriva si misura oltre la prosecuzione naturale del volo. Soglia invariata (1,2 u).
