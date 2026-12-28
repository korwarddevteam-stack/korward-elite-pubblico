# Giro 3364 · PO-3591 — I palloni sono tondi

**Difetto visto:** alla scuola calcio il pallone in primo piano aveva il bordo a spigoli.

**Causa:** sedici spicchi per un pallone che da vicino occupa più di cento punti di schermo; dodici per quelli nella sacca dello spogliatoio.

**Correzione** (`_g3364`, src/16): spicchi secondo la distanza: 48 per il pallone in primo piano, 32 per l'altro sciolto, 24 nella rete della scuola, 20 nello spogliatoio. Le chiamate di disegno restano le stesse (alla scuola i palloni sono già una maglia unica). Rosso `__CPM_NO_G3364`.

**Misura** (schermo 412x915, densità 3): quanto il lato più lungo taglia dentro il cerchio, scuola da 1,72 a 0,34 punti, spogliatoio da 1,34 a 0,48. Costo: circa 5.800 triangoli in più alla scuola e 1.800 nello spogliatoio.

**Guardiano:** `npm run palloni-tondi-3364` (circa 15 s, verde + rosso), riga di src/16 della MAPPA.

**Rifatti, verdi:** mappa-unica, scuola-1770, palloni-1797, spogliatoio-1752 (da solo). `scuola-1172` rosso nel punto dei fotogrammi (21,3 contro 26, ne vuole 22,1): identico con questo giro spento (21 contro 26,3), quindi non viene da qui; causa non cercata.

**Non girati (al treno):** gate, partita-vera, sentinelle.
