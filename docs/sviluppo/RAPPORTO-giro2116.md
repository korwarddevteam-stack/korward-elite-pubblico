# Giro 2116 · PO-2343 · assist da un cross lungo: il finale torna sull'eroe

Voce nuova: dopo un assist su cross lungo la camera torna sul tuo giocatore invece di restare sul portiere battuto.

**Misurato** (partita vera, seme 44, «Cross sul secondo palo», 384x758): gol, poi piu' di 3 s sul portiere a terra; il finale sull'eroe non partiva mai. Causa: il finale (giri 1801-1802) si annullava con l'eroe a 24 u o piu' dalla camera, limite nato per la panoramica; qui la camera del cross stava a 25 u.

**Correzione**: quando dalla camera del cross si passa all'eroe a nero pieno la distanza non conta piu'. La panoramica tiene il suo limite. Nessun costo per fotogramma.

**Guardiano**: `npm run cross-lungo-2116` (partita vera, verde + rosso `__CPM_NO_G2116`).
