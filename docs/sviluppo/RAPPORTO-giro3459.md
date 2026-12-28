# Giro 3459 · PO-3686 · Motore della partita più leggero, partite identiche

- Una partita simulata: mediana 40,3 → 30,6 ms, minimo 35,2 → 26,4 (60 partite, bracci alternati due volte, processore del banco non rallentato). Vale per «Simula», «Vai al prossimo momento» e per ogni battito del motore nella partita giocata.
- Dove andava il tempo: `muoviTutti`, la domanda «è in campo?» (fino a 22 volte per giocatore a battito) e `Math.hypot`.
- Cosa cambia (src/14): in `muoviTutti` «è in campo» si chiede una volta per giocatore; `attivo` legge i cartellini una volta sola; la distanza è scritta in chiaro (`_ipo3459`) con lo stesso calcolo di `Math.hypot`; le posizioni d'inizio battito stanno in due elenchi riusati.
- Identità: 160 partite con forze, semi, tattiche e stadi diversi, tabellino completo uguale carattere per carattere fra calcolo nuovo e `Math.hypot`; un milione di distanze uguali. L'impronta delle 60 partite di misura è uguale anche rispetto al codice di prima del giro (59229c5a7a2b), quindi copre anche `muoviTutti` e `attivo`. `test:logic` 81 su 81.
- Guardiano `npm run motore-3459`: rosso con `CPM_ROSSO=1` (`__CPM_NO_G3459`), braccio rotto `__CPM_ROTTO3459` (distanze dell'uno per mille più lunghe) che cambia 40 partite su 40.
- Limite: sui telefoni il guadagno non è misurato. I browser che non usano V8 potrebbero avere un `Math.hypot` diverso; lì cambia al più l'ultima cifra rispetto a prima, ma ogni partita resta ripetibile.
