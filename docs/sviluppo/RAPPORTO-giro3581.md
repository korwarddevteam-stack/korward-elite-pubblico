# Giro 3581 · PO-3808 — incontro al cross da subito, anche per calciare o controllare

**Richiesta.** Antonio (27/12): «la preparazione dei gesti in generale».

**Difetto.** Partita vera, seme 533 azione 5 («Controllo e tiro fermo»): il cross vola 1,25 s e l'eroe resta immobile per i primi 0,5, poi parte di corsa.

**Causa.** La rincorsa del giro 2863 cominciava negli ultimi 0,8 s del volo. Il giro 3201 l'aveva anticipata solo per il colpo di testa.

**Correzione** (src/12, rosso `__CPM_NO_G3581`). Anche tiri, controlli e cross partono appena il pallone si alza; la rincorsa passa da 2,6 a 3,4 u, così all'arrivo la corsa resta quasi uguale (4,4 contro 4,9 u/s). Punto del colpo, durata ed esito non cambiano.

**Misura dopo.** Nei primi 1,2 s l'eroe è fermo 0,13 s (prima 0,49); pallone a 0,49 u all'arrivo in tutti e due i casi. Stesso effetto sul seme 530 azione 6 (tiro al volo).

**Guardiano.** `npm run cross-incontro-3581`, verde e rosso, ~45 s.

**Verdi.** cross-incontro-3581, stacco-testa-3201, rincorsa-testa-2863, rovesciata-piede-3291, corsa-testa-3264, pallone-testa-3292, pallone-scende-3376, angolo-eroe-3165, volee-62, giro-cross-2277, attesa-testa-2719, mappa-unica, test:logic.

**Rossi non dovuti a questo giro.** volee-cade-2539 (gi9: stessi numeri con il giro spento); volee-d3-119 (distanza del pallone dal portiere dopo l'esito: non confrontato con il giro spento, misura una parte che qui non è toccata).

**Non girati.** Gate completo, partita-vera, career-critical.
