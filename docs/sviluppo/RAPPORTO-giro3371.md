# Giro 3371 · PO-3598 · Il sipario della serata di beneficenza coi club in nero

**Difetto:** il sipario dietro l'eroe prende il primo colore del club. Coi club in nero (nel gioco FC Tyneside, FC Frankfurt, FC Rennese, FC Panteras) era un fondo nero senza pieghe, e l'eroe in tuta scura ci spariva dentro.

**Correzione:** `_sipario3371` in `src/16`. Se il primo colore è quasi nero (canale più forte sotto 56 su 255) il sipario prende il secondo colore; se lo sono tutti e due, un grigio blu. Cambia solo il colore della trama già disegnata: nessun oggetto, trama o attesa in più. Gli altri club non cambiano. Rosso `__CPM_NO_G3371`.

**Misura** (`npm run sipario-nero-3371`, striscia di sipario dietro l'eroe, scala 0-255):

| club | luce prima | luce dopo | pieghe prima | pieghe dopo |
|---|---|---|---|---|
| nero e bianco | 9 | 141 | 17 | 124 |
| nero e rosso | 9 | 116 | 17 | 143 |
| rosso (non deve cambiare) | 94 | 94 | 126 | 126 |

Non girati: gate, partita-vera, sentinelle.

**Controlli:** sipario-nero-3371, mappa-unica, dettagli-2053, capelli-pubblico-3310, copie-1952 verdi. persone-1902: 11 scene verdi nel giro intero, fermato dal mio limite di 700 s; scuola e ospedale rigirate a parte, verdi (ospedale rosso sul tempo di disegno accanto a un'altra prova, 92,5 contro 83,2 ms, verde da solo).

**Riparato anche:** palco-microfono-2624 punto D, rosso pure sulla 760. Il gesto è giusto: la mano sale 0,033 m sopra la spalla e il limite è «oltre 0,03», ma la misura veniva arrotondata a 0,03 prima del confronto. Ora si confronta al millimetro; limite invariato, verde.
