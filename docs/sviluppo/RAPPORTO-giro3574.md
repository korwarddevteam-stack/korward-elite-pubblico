# Giro 3574 · PO-3801 — una maschera della stoffa per tutti

**Richiesta (Antonio, 28/12):** «Spingi tanto sull'ottimizzazione delle scene 3D … le prestazioni del gioco devono essere davvero importanti.»

**Difetto misurato.** Ogni persona vestita (giacca, tuta, pantaloni) portava alla scheda grafica tre immagini sue da 512x512 che dicono dove
c'è stoffa e dove pelle (braccia, due gambe). Non dipendono dal colore: 24 nella fila degli autografi, 12 alle nozze, 6 alla firma, ma i
disegni diversi erano 3 in ogni scena.

**Correzione (src/12).** Dopo aver calcolato la maschera se ne prende l'impronta (due conti da 32 bit sui punti): se c'è già una maschera
con la stessa impronta e lo stesso verso, si usa quella. Vale anche per le trame riprese dal telefono (giro 3478): l'impronta si scrive nel
record (`hm`) e la seconda immagine non si decodifica. Il riferimento è debole (`WeakRef`): chiusa l'ultima scena la maschera se ne va.
Senza `WeakRef` tutto resta come prima. Rosso `__CPM_NO_G3574`, testimone `__CPM_W3574`.

**Misure (banco, seconda apertura, telefono vero mai misurato).**

| scena | maschere | immagini mandate alla scheda grafica |
|---|---|---|
| autografi | 24 → 3 | 122 → 75 MB |
| nozze | 12 → 3 | 123 → 91 MB |
| firma | 6 → 3 | 31 → 26 MB |

I MB sono di una corsa per braccio, contati all'apertura del velo: chi arriva dopo sposta il numero. La parte certa è quella delle maschere,
circa 1,4 MB l'una (29 MB negli autografi). Il tempo di apertura è dentro il rumore del banco: nessun guadagno di tempo dichiarato.

**Guardiano** `npm run maschere-uniche-3574` (~45 s): autografi e firma, dipinte e poi riprese; punti identici al braccio senza regola,
maglia per maglia. Braccio rosso `CPM_ROSSO=1` rosso.

**Unione.** Il ramo contiene main 797; conflitti fusi a caratteri in src/11, src/16 e ci-runner.mjs.

**Controlli.** Verdi: maschere-uniche-3574, polsini-1105, abiti-3435, trame-3478, abito-573, infermeria-1018, calze-svelte-3452,
persone-svelte-3453, pronta-3441, design-system, test:logic, mappa-unica. Non girati (al treno): gate completo, partita-vera, sentinelle,
career-critical, pelle-240 intera.
