# Giro 3374 · PO-3601 · La tuta dei club gialli e arancioni non è marrone

**Difetto:** la felpa della tuta è il colore del club scurito del 40% e i pantaloni del 70%. Rosso, blu e verde diventano rosso, blu e verde scuri; giallo e arancione diventavano marrone, un colore che il club non ha. Sono 40 club del gioco (fra gli altri FC Goldwald, FC Wolverhampton, FC Scaligero, FC Submarino, FC Istanbul).

**Correzione:** `_oro3374` in `src/12` riconosce il primo colore giallo o arancione: la felpa resta del suo colore (scurita del 12%) e i pantaloni sono antracite. Vale ovunque si veste la tuta del club, mister compreso. Solo colori: nessun disegno, trama o attesa in più. Rosso `__CPM_NO_G3374`.

**Misura** (`npm run tuta-gialla-3374`, fotogramma disegnato; felpa = canale più forte 0-255, pantaloni = quanto è colorata la stoffa, 0 grigio e 1 colore pieno):

| scena, club | felpa prima | dopo | pantaloni prima | dopo |
|---|---|---|---|---|
| beneficenza, giallo | 188 | 230 | 0,77 | 0,22 |
| ospedale, arancione | 184 | 232 | 0,75 | 0,22 |
| ospedale, rosso (stesso colore, braccio in movimento) | 132 | 140 | 0,73 | 0,73 |

Resta: il colletto a coste della felpa gialla è un giallo scuro, come negli altri club è il tono scuro del loro colore.

**Controlli:** tuta-gialla-3374, mappa-unica, pantaloni-neri-3372, pantaloni-tuta-2858, riga-tuta-2861, tuta-2091, inguine-3287, stessa-tuta-3332, manica-tuta-3307, seduti-2902 verdi. Non girati: gate, partita-vera, sentinelle.
