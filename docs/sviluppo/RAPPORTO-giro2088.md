# Giro 2088 · PO-2315 — Gli strappi scuri sul retro del colletto

**Cosa si vedeva.** Da dietro, sotto il bordo del colletto, uno spicchio scuro come uno strappo e file di puntini scuri, su avversari, compagni e arbitro (corpi leggeri).

**Causa (misurata).** Appena sotto il bordo la fodera sta a mezzo millimetro dalla stoffa di fuori, sul corpo leggero proprio addosso: in posa passa davanti. I puntini sono triangolini visti di taglio, dove il rilievo della tela vinceva sulla forma e dava una luce sbagliata.

**Correzione.** `_fodera2088` (src/11), una volta al caricamento: dietro la nuca, 6 cm per lato sfumando, i punti della fodera vanno 4 mm dietro la stoffa di fuori e il suo bordo si stacca di un millimetro. La stoffa di fuori non si muove. In `_stoffa1741` (src/12) il rilievo non può superare la forma sui triangoli visti di taglio. Interruttore `__CPM_NO_G2088`.

**Guardiano.** `npm run colletto-2088`: 69 maglie in posa, raggi da dietro sulla fascia di 1 cm sotto il bordo; quota in cui la fodera sta davanti: 0,00% (peggiore 0,00%), rosso 0,38-0,52% (peggiore 3,1-3,8%).

**Resta.** Da 20-30 cm si può ancora vedere qualche trattino sottile quanto un punto dello schermo.

**Controlli.** Verdi: collo-verso-2023, colletto-1817, colletto-1835, collo-1795, colletto-1993, collo-luce-1994, stoffa-1741, maniche-1799, maglia-1749, mappa-unica; spogliatoio guardato in foto (maglie intatte, colletto non da vicino). collo-luce-1994 e colletto-1993 a volte uscivano «non giudicato» anche senza questo ritocco (meno di 5 corpi a dettaglio pieno nelle prime tre scene): ora continuano su altre scene finché bastano, soglie invariate. Non girati: gate, partita-vera, sentinelle, budget-1631.

![prima e dopo](giro2088-prima-dopo.jpg)
