# Giro 1992 · PO-2219 — lo stemma sul petto non si deforma a uovo

**Difetto.** Lo stemma (giro 1838) si disegna sulla maglia nella posa di partenza, con le braccia larghe. In campo le braccia scendono, la stoffa del petto
si stringe di circa 1/7, si allunga del 6% e si inclina: lo stemma tondo diventava un uovo storto.

**Correzione.** `_pos1992` (src/12): lo shader posa lo stemma con la deformazione contraria e mezzo centimetro piu' verso il centro. Solo costanti, nessuna
variante di shader. Vale per maglie e tute. Rosso `__CPM_NO_G1992`.

**Misura** (`npm run stemma-1992`, forma dello stemma sui pixel, visto di fronte alla stoffa): larghezza rispetto al disegno 0,770 → 0,932; errore di forma
0,294 (8 corpi) → 0,135 (11 corpi). Le pose variano da corpo a corpo (0,83-1,13): nei movimenti ampi un po' di deformazione resta, come sulla stoffa vera.

**Verdi:** stemma-1992 (verde e rosso), stemma-1838, scritte-1742, mappa-unica. **Non girati:** gate completo, partita-vera, sentinelle, budget-1631 (treno).
La tuta usa la stessa correzione ma non e' stata rifotografata da vicino.

Foto: `giro1992-prima-dopo.jpg` (sopra prima, sotto dopo).
