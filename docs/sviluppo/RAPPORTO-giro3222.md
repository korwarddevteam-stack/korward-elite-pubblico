# Giro 3222 · PO-3449 — agli autografi la foto ricordo aspetta tutti i tifosi

**Difetto.** Il velo della scena si alza comunque dopo 10 s. Su un telefono lento in quel momento i tifosi pronti sono pochi: la foto ricordo partiva lo
stesso, l'eroe restava abbracciato al vuoto e chi arrivava dopo rimaneva nella posa della fila, di profilo e fuori posto.

**Misure** (scena vera, teste già pronte):

| processore | velo alzato con | quando sono tutti e 8 |
|---|---|---|
| normale | 8 tifosi (6,7 s) | 6,1 s |
| 4 volte più lento | 5 tifosi | 17 s |
| 8 volte più lento (codice nuovo) | 2 tifosi | 32 s |

**Correzione** (`src/16`): i due orologi della scena (3D e riquadro) si fermano 0,6 s prima dello stacco finché i corpi non ci sono tutti, al massimo
9 s; chi arriva a foto iniziata si mette al suo posto della foto. Con i corpi pronti in tempo non cambia nulla. Rosso `__CPM_NO_G3222`.

**Guardiano** `npm run autografi-tutti-3222` (20 s, due bracci insieme): il tetto del velo portato a 1,5 s riproduce il telefono lento senza rallentare il
banco. Verde: 8 tifosi su 8 quando parte la foto, 8 al loro posto, foto scattata. Rosso: 0 su 8, nessuna foto.

**Resta**: oltre 8 volte più lento un tifoso può ancora entrare a foto iniziata (visto una volta, al suo posto).

**Provati** sul codice finale (1184 e volti-autografi-2715 rossi col banco carico per i soli tempi, verdi da soli): autografi-tutti-3222, autografi-883, 1023, 1184, 1719, 1877, gemelli-2621, volti-autografi-2715, mappa-unica, check-src
identico. Non girati: gate, partita-vera, sentinelle, memoria, spalle-146, pelle-240.
