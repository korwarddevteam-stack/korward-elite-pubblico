# Giro 987 — PO-1143 cartellone sponsor «doppio e sovrapposto»

**Riprodotto** a 412x915 nella sala stampa dopo la partita (intervista): sopra il tabellino stavano due file sfalsate di marchi (3 + 2, «Korward Elite» e lo sponsor), la seconda attaccata al bordo del tabellino. Si leggevano come due cartelloni sovrapposti.
(Il tabellino della gara a fine partita non ha nessun cartellone: controllato, non c'entra.)

**Correzione** (src/16, sala stampa 2D): una fila sola, centrata nella fascia sopra il tabellino. Rosso `__CPM_NO_G987`.
**Guardiano** `tests/visual/cartellone-987.mjs`: verde 1 fila, nessun marchio sotto il tabellino; rosso 2 file.
**Girati:** cartellone-987 (verde+rosso), design-system, griglia-mobile 14x5, check-src. Non girati: gate, partita-vera (solo grafica).
Foto prima/dopo: giri/giro987/cartellone-prima-dopo.jpg (sinistra prima, destra dopo).
Punto 2 (Inizia stagione): tolto, Antonio dice che non è un problema.
