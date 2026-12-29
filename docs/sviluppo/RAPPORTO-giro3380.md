# Giro 3380 · PO-3607 · Il nome della fondazione sta tutto nel quadro

**Difetto:** alla serata di beneficenza, dalla metà della scena in poi, coi club dal nome lungo la scritta «FONDAZIONE …» sul cartello bianco usciva dal bordo destro dello schermo (Manchester Rovers) o lo toccava (FC Wolverhampton).

**Correzione:** `testo` delle scene di impegno (`src/16`) accetta quanta parte del cartello può occupare la scritta; la fondazione sta nel 56%, rimpicciolita e non schiacciata. I nomi corti restano grandi uguale. Rosso `__CPM_NO_G3380`.

**Misura** (`npm run cartello-nome-3380`, margine dai bordi in percento della larghezza, a 6 s; schermo 412×915):

| club | sinistra prima | destra prima | sinistra dopo | destra dopo |
|---|---|---|---|---|
| Manchester Rovers | 5,0 | −0,7 | 11,7 | 6,7 |
| FC Wolverhampton | 5,9 | 0,5 | 11,7 | 6,9 |
| FC Friulano | 16,5 | 12,2 | 16,5 | 12,2 |

**Controlli:** cartello-nome-3380, mappa-unica, scritte-club-3309, palco-microfono-2624, sipario-nero-3371, dettagli-2053 verdi. Non girati: gate, partita-vera, sentinelle.
