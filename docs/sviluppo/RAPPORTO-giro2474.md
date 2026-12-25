# Giro 2474 (PO-2701): nessun coriandolo gigante davanti all'eroe

- Difetto (collaudo sulla 7.999.710, seme 22, scena 81): nell'esultanza un coriandolo passava a mezzo metro dalla camera e copriva mezzo busto per circa mezzo secondo.
- Correzione (src/12, `_bo1702.passo`): sotto 3,5 u dalla camera il coriandolo non cresce piu' sullo schermo, sotto 0,6 u sparisce. Nessun disegno in piu'.
- Misura: il piu' grande sullo schermo passa dal 16,7% al 4,9% dell'altezza.
- Ritirata `__CPM_NO_G2474`. Guardiano `npm run coriandoli-2474` (film a passo fisso, verde + rosso).
