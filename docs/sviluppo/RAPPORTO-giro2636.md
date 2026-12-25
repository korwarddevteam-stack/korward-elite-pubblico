# Giro 2636 — il finale dopo il contrasto non riprende l'eroe di schiena

Voce nuova (PO-2863).

**Difetto.** Partita vera, seme 152, highlight 1 («Anticipa sul primo controllo», riuscito): per tutto il finale (1,8 s) si vedeva la schiena dell'eroe.

**Causa misurata.** Il «davanti» memorizzato dal finale segue il corpo solo se si gira di piu' di 0,9 rad. Dopo il contrasto il corpo restava girato di 0,65-0,9 e la camera stava di lato a 1,5: insieme 2,15 rad, cioe' da dietro.

**Correzione** (`src/12`, finale 1800). A contrasto finito, se la camera di arrivo starebbe a piu' di 1,65 rad dal davanti vero, il davanti memorizzato torna a seguire il corpo. Nessun costo in piu'. Rosso `__CPM_NO_G2636`.

**Misura.** Angolo a fine scena 1,24 (di tre quarti) contro 2,15. Al banco, su 17 difese riuscite, nessun finale restava di schiena gia' prima: il caso e' raro.

**Guardiano.** `npm run viso-finale-2636` (banco, 4 difese riuscite, verde + rosso). In partita vera la scena non torna uguale a ogni corsa (due corse rosse su tre), quindi lo scarto fra corpo e camera si provoca con `__CPM_OST2636`, solo in collaudo.
