# Giro 2859 (PO-3086): i pantaloni hanno le pieghe

**Difetto.** Visti da vicino (autografi, fisioterapia, firma, ospedale) i pantaloni erano due tubi lisci sotto una giacca con le pieghe.

**Causa.** Le gambe avevano una tinta sola e nessun rilievo della stoffa.

**Correzione** (`_PIEGHE2859` in `_bacino2050`, src/12). Ombre di piega a ginocchio, sopra la scarpa e, leggere, all'attacco della coscia; cucitura lungo il fianco sugli abiti (nella tuta c'e' la riga del 2858). Calcolate nello shader che le gambe avevano gia': nessun triangolo, nessuna trama, nessun programma in piu'. Rosso `__CPM_NO_G2859`.

**Misura** (quanto cambia la luce lungo la gamba, luce uniforme): ginocchio 0 % -> 6-9 %, caviglia 0-2 % -> 6-9 %, meta' polpaccio sotto il 2 %; cucitura visibile nel 96 % delle righe.

**Provato e ridotto:** pieghe piu' forti all'attacco della coscia (orlo-2049 rosso: 0,38 contro 0,30, sembravano la vecchia fascia sul cavallo). Il controllo non e' stato toccato.

**Guardiano** `npm run pieghe-pantaloni-2859` (~20 s).

**Verdi sulla versione finale:** pieghe-pantaloni-2859, pantaloni-tuta-2858, orlo-2049, abito-573, mister-tuta, tuta-1106.
**Verdi prima dell'ultimo alleggerimento delle pieghe:** tuta-876, abito-581, orlo-2185, bacino-2183, scarpe-2229, scarpe-1791, panchina-2015, zona-mista-2048, camice-2717, mappa-unica.
**Gia' rosso prima, invariato:** programmi-2194 (64 contro 68).
**Non girati:** gate, partita-vera, sentinelle.
