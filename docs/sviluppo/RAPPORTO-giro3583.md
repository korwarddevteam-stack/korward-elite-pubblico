# Giro 3583 · PO-3810 — al volo la gamba si carica mentre il pallone arriva

**Richiesta.** Antonio (27/12): «i tiri, colpi di testa ecc possono diventare ancora più naturali», «la preparazione dei gesti in generale».

**Difetto.** Partita vera, seme 539 azione 3 («Volée di collo potente»): il cross arriva sull'eroe, il pallone gli resta dentro il corpo per 0,86 s (non si vede più) e solo dopo parte il tiro.

**Causa.** Il gesto del tiro partiva quando il cross era già arrivato, e il suo caricamento dura circa 0,7 s. Sul colpo di testa lo stacco è già anticipato (7.999.33), sul tiro al volo no.

**Correzione** (src/12, rosso `__CPM_NO_G3583`). Sul tiro al volo da un cross del motore (rovesciate escluse) la costruzione cede il passo al gesto quando al cross manca il tempo del caricamento; il pallone finisce il volo sul piede che calcia (volo del giro 274, con la salita e la discesa che aveva). Durata del tiro e tuffo del portiere si calcolano dal punto del colpo: calcolati da dove il cross era in quel momento, il tiro durava 1,06 s invece di 0,57 e il portiere si tuffava tardi. L'azione è più corta di circa 0,5 s; esito e probabilità non cambiano.

**Misura dopo.** Pallone addosso all'eroe prima del tiro: 0,13 s (prima 0,86). Tiro 0,53 s, tuffo a tempo.

**Guardiano.** `npm run volee-incontro-3583`, verde e rosso, ~55 s.

**Adeguato.** compagno-cross-3582: il braccio rosso spegne anche questo giro (la sua scena cambiava e non separava più).

**Verdi.** volee-incontro-3583, compagno-cross-3582, volee-62, volee-cade-2539, rovesciata-piede-3291, volo-lontano-2818, giro-cross-2277, attesa-testa-2719, pallone-testa-3292, pallone-scende-3376, cross-incontro-3581, stacco-testa-3201, scatti-2212, gk-dive-sync, portiere-calcio-1623, parata-mani-2965, palla-bassa-3263, mappa-unica, test:logic.

**Rosso già prima.** volee-d3-119 (rosso anche nei giri precedenti).

**Non girati.** Gate completo, partita-vera, career-critical.
