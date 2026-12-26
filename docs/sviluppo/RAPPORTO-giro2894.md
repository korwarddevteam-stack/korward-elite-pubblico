# Giro 2894 · PO-3121 — I calzoncini hanno la banda del club

**Difetto (visto da vicino).** Maglia, calzettoni e tuta portano i colori del club; i calzoncini erano una macchia tinta unita in tutte le scene e in partita.

**Correzione (src/12, `banda2894` + ramo calzoncini di `_stoffa1741`).** Banda di 2,6 cm lungo i due fianchi, a cavallo della cucitura, con una cucitura per bordo; seconda cucitura all'orlo.
Colore: il secondo colore del club se stacca dalla stoffa, altrimenti quello della maglia (calzoncini bianchi e secondo colore giallo: banda rossa); se niente stacca, nessuna banda.
Solo chi ha un numero: arbitro e pigiama restano lisci. Stesso shader, nessuna trama in più.

**Guardiano.** `npm run calzoncini-banda-2894` (~10 s): banda sul 98 % delle righe di ogni fianco, larghezza regolare, numero davanti identico, niente banda senza numero, scelta del colore. Rosso `__CPM_NO_G2894`: 0 %.

**Verdi:** mappa-unica, orlo-2049, orlo-2185, bacino-2183, ginocchia-2618, caviglia-2862, pantaloni-tuta-2858, pieghe-pantaloni-2859, calzettoni-2453, orlo-ombra-2667, sponsor-1925, stoffa-1741, maglia-scene-2451, tuta-tasche-2893.
**Rossi già da prima:** programmi-2194, kit-061.
**Non girati:** gate, partita-vera, sentinelle (al treno).

![prima e dopo](giro2894-prima-dopo.jpg)
