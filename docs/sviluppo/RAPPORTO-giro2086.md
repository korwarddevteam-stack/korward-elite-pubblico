# Giro 2086 · PO-2313 · la testa dell'eroe resta nel quadro anche se segna sulla linea

Voce nuova: «Se segni vicino alla linea di fondo, nell'esultanza la camera non ti finisce piu' addosso».

**Misura.** Partita vera a passo fisso (seme 31, primo highlight, gol a x 46,8): il limite del campo (x 47,5) schiacciava la camera a 2,2 u dall'eroe invece di 4,1; testa fuori dal quadro per piu' di un secondo. E' raro: su 19 gol forzati al banco non capita mai (minimo 3,8 u).

**Correzione** (src/12, camera dell'esultanza, rosso `__CPM_NO_G2086`): cio' che il limite toglie in profondita' la camera lo riprende di lato, dalla parte scelta una volta sola. Ora 4,1 u. Nessun disegno in piu'.

Scatta solo quando il bordo ferma davvero la camera (la prima stesura scattava anche sull'anticipo della corsa e gol-diversi-1977 usciva rosso una volta su due; poi due volte verde).

**Guardiano** `npm run testa-2086` (~70 s, la stessa partita vera, verde e rosso). Verdi: gol-diversi-1977, festa-libera-1806, esultanza-fronte-1413, posto-2085, ritmo-1979, test:logic, mappa-unica. Gate completo non girato da qui (lo copre il treno).

**Guardato e lasciato:** camera ferma nel finale: in una partita vera dura al massimo 0,5 s.
