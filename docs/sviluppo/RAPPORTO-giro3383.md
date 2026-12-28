# Giro 3383 · PO-3610 · Ospedale, lo striscione dei bambini sta nel foglio

**Difetto:** sullo striscione dipinto «FORZA CAMPIONI» l'ultima lettera finiva sulla stellina; coi club esteri la frase è più lunga e le lettere arrivavano al bordo del foglio.

**Causa:** corpo fisso a 104 e larghezza stimata male: lo spazio fra le lettere era contato per 13, non per tutte.

**Correzione:** `src/16`, stessa tela: si somma la larghezza vera, e se supera 600 punti su 768 la scritta si rimpicciolisce; sempre centrata fra le stelline. Rosso `__CPM_NO_G3383`.

**Misura** (`npm run forza-campioni-3383`, punti liberi a sinistra e a destra, su 768):

| lingua | prima | dopo |
|---|---|---|
| italiano | 44 e 44 | 84 e 84 |
| inglese | 16 e 9 | 71 e 71 |
| tedesco | 9 e 13 | 66 e 65 |
| turco | 11 e 9 | 74 e 73 |

Riguardate nel codice le altre frasi tradotte delle scene di `src/16`: hanno già una larghezza massima o si rimpiccioliscono, tranne il «grazie» del disegno col cuore, che è corto.

**Controlli:** forza-campioni-3383, mappa-unica, ospedale-1170, ospedale-1772, scritte-club-3309 verdi. Non girati: gate, partita-vera, sentinelle.
