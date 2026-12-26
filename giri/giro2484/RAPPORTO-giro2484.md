# Giro 2484 · PO-2711 — colori-2298 braccio B: era la sonda

**Domanda (coordinatore 26/12 03:25):** colori-2298 B è rosso (x0,69-0,88 contro la soglia 0,6). È il gioco o la sonda? Correggere quello giusto, senza allargare soglie.

## Misura
- Il braccio B misurava il costo di `sviluppoColore178` (scene.onBeforeRender, giro 2298) dentro finestre da 1,5 s della parata a CPU x4. In quelle finestre la pagina disegna **4-6 fotogrammi**: il rapporto verde/rosso balla da solo.
  - Stesso commit del giro 2298 (514088e7, primo genitore 119): 0,33 · 0,42 · 0,50 · 0,70 in quattro corse.
  - Primo genitore 104: 0,99 · 0,73. HEAD: 0,69-0,88, uguale prima e dopo il giro 2483.
- La stessa funzione chiamata direttamente (40 chiamate per campione, 16 campioni alternati verde/rosso, stessa scena e stessa camera): **verde 0,75-1,04 ms, rosso 4,7-12 ms (x0,08-0,16)**. Il guadagno del 2298 c'è ancora tutto.

**Conclusione: è la sonda.** Il gioco non si tocca.

## Correzione (solo `tests/visual/colori-2298.mjs`)
- Nuovo pezzo C: chiamate dirette di `onBeforeRender`/`onAfterRender` della scena, bracci alternati, giudicato con la **soglia di prima** (verde ≤ 0,6 x rosso).
- Il B nel disegno resta stampato come informativo («solo informativa»), non giudica più.
- Esito: verde **PASS x0,09**; rosso (`CPM_ROSSO2298=1`, giro tutto ogni fotogramma) **cade a x1,06**.

## Catena
`node ci-runner.mjs giro colori-2298` (18 passi): vedi riga finale sotto.
- Esito: **18/18 verdi** sulla 7.999.727 (colori-2298 149 s, career-critical 486 s, partita-vera 428 s).
