# Giri 3981-3982 · PO-4208-4209 · Le trame dipinte si svuotavano cambiando app

**Antonio, 31/12 00:15:** «Errore caricamento scena 3d» (spogliatoio del derby nero, teste senza occhi ne' bocca), 00:16 «Si vede male anche l'ingresso in campo» (bambini neri). Era passato all'app Claude e tornato al gioco.

**Causa, riprodotta identica alla foto.** Quando Android butta la grafica del browser, ogni `<canvas>` 2D gia' dipinto si svuota. Il gioco tiene in memoria volti, maglie, divise, arredi e li ridava alla scena vuoti. Chiudendo il processo grafico: 28 trame su 28 vuote, quadro nero dal 3% al 61%. Uguale su 827 e 828: non nasce nella 828.
- `WEBGL_lose_context` da solo non lo mostra: le tele 2D restano piene.
- `willReadFrequently` su un canvas HTML non basta (provato su Chromium 159): si svuota anche quello. Resta intera la `OffscreenCanvas`.

**3981 (src/01, un punto solo).** `document.createElement('canvas')` restituisce una `OffscreenCanvas` dipinta in memoria (con `toDataURL`, `toBlob`, `instanceof HTMLCanvasElement`). Un canvas che deve stare nella pagina si chiede con `'CANVAS'` (oggi solo il campo 2D). Rosso `__CPM_NO_G3981`.

**3982 (src/16).** Prima di togliere l'attesa si guarda se le trame dei pezzi opachi hanno ancora qualcosa: con tre o piu' vuote la scena non si scopre e la rete 3707 va avanti col suo tasto (causa «trame vuote»). Rosso `__CPM_NO_G3982`. Limite: riconosce trame del tutto vuote, non un volto dipinto a meta'.

**3982B (src/12).** Trovato rifacendo il percorso: la partita che si smonta spoglia i testimoni `__CPM_*` e toglieva dallo spogliatoio ancora aperto un elenco di numeri; il suo ciclo cadeva un fotogramma ogni sei («reading 'push'»). Gli elenchi di soli valori ora restano. Rosso `__CPM_NO_G3982B`. Puo' contribuire agli scatti della festa, non e' provato che sia quello che ha visto Antonio.

**Peso, 827 / 828 / correzione** (spogliatoio poi parata, processo della pagina, memoria ripulita): 828 753 e 708 MB, correzione 683 e 739 MB. Differenza dentro il rumore; tempi di apertura uguali; anche 827 e 828 sono pari.

**Percorso di Antonio** (derby, formazioni, grafica buttata, spogliatoio, ingresso): sulla 828 bambini neri, con la correzione vestiti.

**Guardiano** `npm run trame-3981`: chiude davvero il processo grafico, circa 75 s.

**Non provato:** su un telefono Android vero. Il sintomo e' identico, la perdita e' provocata.
