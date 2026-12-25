# Giro 2718 · PO-2945 — la barra «Vivi la settimana» non copre più i tasti di «Da decidere»

**Difetto (test da giocatore sulla 7.999.714, 384×758, salvataggio col rinnovo in corso).** Dopo il rinnovo e «Il peso della maglia»
resta UNA sola scelta in «Da decidere», la carta dello sponsor dello scarpino, che resta aperta senza `[data-dec1253-corpo]`. La barra
fissa del giro 1939 guardava solo quel marcatore e compariva sopra le strisce: copriva «Crinale Sport» e «Non ora» finché non si scorreva.

**Correzione (src/18, `BarraGioca1939`).** La barra resta nascosta anche quando un tasto qualsiasi della sezione delle scelte
(`[data-cpm=scelte199]`) finirebbe sotto di lei. Rosso `__CPM_NO_G2718`.

**Guardiano `npm run copre-2718`** (fixture `rinnovo-2718.json`, salvataggio sintetico): 384×758 e 360×640 +30%, dalla cima a fondo
pagina a passi di 120 px. Verde: nessun tasto delle scelte sotto la barra, «Non ora» toccabile (8 viste), a fondo pagina nessun tasto
della Home sotto la barra. Rosso: la barra copre «Crinale Sport» e «Non ora» → cade.

**Altre schermate.** 4 salvataggi (inizio stagione, settimana della partita chiave, presidente, rinnovo) × 6 schede, due taglie, ogni
scelta aperta una alla volta: a fondo pagina nessun tasto resta coperto dalla barra o dalle strisce (il «Ci penso» del richiamo del
presidente sta in una finestra sopra la barra ed è toccabile).

**Verdi:** copre-2718 (verde + rosso), barra-1939, scelte-1253, griglia-mobile, design-system, test:logic, save-compat, career-critical,
mappa-unica. Non girati: gate completo, partita-vera (solo grafica della Home).
