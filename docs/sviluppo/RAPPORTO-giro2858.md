# Giro 2858 (PO-3085): i pantaloni della tuta hanno la riga del club

**Difetto.** In spogliatoio, a bordo campo, in ospedale e alla firma i pantaloni della tuta erano una macchia quasi nera, senza la riga che la giacca ha sulla manica.

**Causa.** Le gambe avevano una tinta sola (82 % verso il nero) e nessun disegno.

**Correzione** (src/12, `_riga2858` + `_bacino2050`). Riga del colore del club lungo il fianco esterno, dalla vita all'orlo, disegnata nello shader che le gambe avevano gia'; tinta della stoffa al 70 % invece dell'82 %. Gli abiti dei ruoli non cambiano. Nessun triangolo, nessuna trama in piu'. Rosso `__CPM_NO_G2858`.

**Misura** (righe dell'immagine, viste di lato, in cui la riga si vede): 0 % -> 100 % su tutte e due le gambe, larghezza costante; 0 % sugli abiti.

**Guardiano** `npm run pantaloni-tuta-2858` (~20 s).

**Verdi:** pantaloni-tuta-2858, tuta-1106, tuta-876, mister-tuta, abito-573, abito-581, orlo-2049, orlo-2185, bacino-2183, scarpe-2229, scarpe-1791, panchina-2015, zona-mista-2048, camice-2717, cuciture-abiti-2856, giacca-chiusura-2857, mappa-unica.
**Gia' rosso prima, invariato:** programmi-2194 (64 contro 68).
**Non girati:** gate, partita-vera, sentinelle.
