# Giro 2928 · PO-3155 — Tuta e giubbotto visti di spalle

**Difetto.** In zona mista il giornalista dà la schiena alla camera: dietro il giubbotto aveva un rettangolo per colletto e una riga dritta. La tuta dietro era liscia.

**Cosa cambia** (`src/12`)
- Giubbotto (`_schiena2926`): colletto rivoltato, sprone curvo che si assottiglia verso la spalla, cuciture dei fianchi, due cuciture lunghe.
- Tuta (`_DIETRO2928`, dentro il motivo 9 della maglia): sprone col filetto del club, cuciture dei pannelli. Nessun programma grafico in più.
- Rosso `__CPM_NO_G2928` (per la tuta in una pagina a parte).

**Misura** (`npm run schiena-tuta-2928`): curva dello sprone del giubbotto da 0 ad almeno 6 punti; cuciture lunghe 0 → 100 % delle righe su entrambi; filetto della tuta 0 → 100 % delle colonne; il colletto resta.

**Controlli verdi:** schiena-tuta-2928, mappa-unica, schiena-abiti-2926, tuta-tasche-2893, giubbotto-felpa-2892, riga-tuta-2861, pieghe-maniche-2860, cuciture-abiti-2856, giubbotto-cucitura-2854, camice-polo-2891, giacca-risvolti-2890, giacca-chiusura-2857, maniche-2014, mister-tuta, tuta-1106, tuta-876, zona-mista-2048, viso-zona-2665, panchina-2015, orlo-1793, stoffa-1741, abito-573, abito-581, volti-autografi-2715, persone-1902 (autografi, firma, zonamista).

**Da sapere.** `persone-1902 firma` balla sul tempo di un disegno: rossa 2 volte insieme ad altre scene, verde 2 volte su 2 da sola (168 contro 165 ms, 157,6 contro 155,5). `viso-zona-2665` rosso una volta sotto carico, verde da solo. `programmi-2194` rosso come prima (64 contro 68).

**Limite.** Sul giubbotto non c'è la cucitura del giro manica: lì il disegno del busto finisce e la riga usciva a pezzi.

**Non girati:** gate completo, partita-vera, sentinelle.
