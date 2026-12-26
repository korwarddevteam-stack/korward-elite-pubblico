# Giro 2787 (PO-3014): nelle scene di tiro il compagno non sta addosso all'eroe

Difetto (partita vera, seme 611, «Conclusione di prima»): il compagno nominato per ricevere il pallone stava a 1,3-1,6 u dall'eroe che tirava, fermo per lettura e
tiro, e copriva pallone e muro del difensore. Causa: il suo punto (giro 99) si calcola dall'eroe all'apertura, 12 u avanti; poi il teatro porta l'eroe avanti di 11 u,
proprio li'. Nelle scene di passaggio il punto segue gia' l'eroe (giro 424), in quelle di tiro no.

Correzione (src/12): se l'eroe arriva a meno di 5 u dal punto, il punto si allarga di lato sotto lo stesso stacco nero. Rosso `__CPM_NO_G2787`.

Guardiano `npm run compagno-largo-2787`: verde 5,95 u, rosso 1,35 u.

Quanto capita: 1 caso su 12 azioni di partita vera guardate o misurate. Una prima correzione sulla bolla fra giocatori non aveva effetto ed e' stata tolta.
