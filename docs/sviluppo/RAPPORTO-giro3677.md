# Giro 3677 · PO-3904 · Corpi e volti caricati dal menu anche coi telefoni da 2-3 GB

Richiesta: Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

**Difetto.** Dal giro 3627 il file dei corpi e i volti di eroe, mister, presidente e staff si chiedono gia' nel menu, ma sotto i 4 GB dichiarati no: allora li' non si preparava nessuna scena. Dal 3658 si preparano, e la prima aspettava ancora quei file.

**Correzione (src/17, `scaldaModello3627`).** Il limite scende da 4 a 2 GB. Sono gli stessi file che la Home carica comunque pochi secondi dopo: cambia solo quando. Restano esclusi i telefoni sotto i 2 GB, il risparmio dati e il 3D spento. Interruttore del rosso: `window.__CPM_NO_G3677`.

**Misura (banco, processore x2, telefono finto da 2 GB, 2 s di ritardo di rete sul file dei corpi).** Prima scena pronta dopo «Continua»: 7,7 s prima, 5,4-5,6 s dopo. Fermo piu' lungo del menu 99 ms (tetto 250). Senza salvataggi non si scarica niente. Telefono vero non misurato.

**Guardiano.** `npm run pronta-3677` (pronta-3627.mjs con CPM_GB=2): rosso che deve bocciare A, poi verde.

**Girati sul build:** pronta-3677, pronta-3627, poca-memoria-3658, calma-3657, design-system, test:logic, mappa-unica: verdi. Con un altro controllo insieme i tempi salgono a 9,6 s prima e 7,2 dopo: stessa differenza.
**Non girati:** gate, partita-vera, sentinelle, career-critical (li fa il treno).
