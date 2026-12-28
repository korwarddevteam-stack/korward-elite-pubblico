# Giro 3287 · PO-3514 — I pantaloni della tuta non sembrano piu' strappati

**Difetto visto:** con le tute chiare, sulle cosce del mister nello spogliatoio c'era un bordo frastagliato, come stoffa strappata, e un filo chiaro all'interno della gamba. Trovato riguardando dodici scene con club bianco, nero e verde (finora viste con un club solo).

**Causa:** vita e gambe sono due pezzi che si tagliano a vicenda all'inguine. Il giro 2050 dava ai due la stessa forma liscia per la luce, ma non dappertutto: sul cavallo restava la forma del 2049, e le gambe arrivavano al peso pieno solo a 0,76. In piu' la forma cambiava verso fra davanti e dietro e a meta' si annullava: una riga di punti chiari.

**Correzione** (`_g3287`, src/12): una sola forma liscia per i due pezzi, piena da 0,72 in su; davanti e dietro separati, cosi' non si annulla. Chi e' seduto tiene la misura di prima sulle cosce (la prima stesura gli metteva punti neri: preso da `seduti-2902`). Nessun triangolo, trama o programma in piu'. Interruttore `__CPM_NO_G3287`.

**Misura** (mister, camera a 1,5 m): salto di luce lungo il confine 13% -> 5%; punti del filo chiaro 11-13 -> 0. Quattro ripetizioni uguali.

**Guardiano:** `npm run inguine-3287` (12 s, verde + rosso), nella riga di src/12 della MAPPA.

**Rifatti col codice finale, verdi:** inguine-3287, seduti-2902, pieghe-pantaloni-2859, pantaloni-tuta-2858, orlo-2049, tuta-dritta-2938, bacino-2183, infermiera-1049, infermeria-1183, bordocampo-876, tuta-876, abito-581.

**Verdi prima dell'ultimo ritocco (che tocca solo chi e' seduto), non rifatti dopo:** riga-fronte-2899, scarpe-vere-2895, cavallo-2927, autista-2450.

**Rossi, uguali sulla copia della 760 senza il giro:** programmi-2194 (63 contro 67 in entrambe; una volta su tre, con altre prove accanto, anche «stessa immagine» falso, vero da solo) e mister-tuta (una mappa del busto a 1024 calcolata in partita).

**Non girati (al treno):** gate, partita-vera, sentinelle.
