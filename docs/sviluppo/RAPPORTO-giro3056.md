# Giro 3056 · PO-3283 — i gesti di corsa si preparano prima, non in mezzo all'azione

**Sintomo.** Un fotogramma molto lento isolato, spesso dopo il gol o alla scelta (processore 4 volte più lento).
**Causa** (profilo del processore, fotogrammi peggiori contro quelli normali, funzione per funzione). Pressing e chiamata sullo scatto (giro 2687) si costruiscono
alla prima richiesta, cioè dentro l'azione, e subito dopo si misura il loro passo.
**Correzione** (`src/12`: `_scattoG3056`, `_prep3056`, `_passo3056`). Le stesse clip e gli stessi passi si preparano un pezzo ogni 80 ms mentre si gioca sul campo 2D, quando il 3D è fermo.
Niente in più prima dell'ingresso in campo. Se il gesto serve prima, si costruisce sul momento come oggi. Su PC, senza campo 2D, resta come oggi. Rosso `__CPM_NO_G3056`.
**Misura** (partita vera, seme 77, CPU ×4, un fotogramma): 98 ms di costruzione + 25 ms di misura del passo; con la correzione nessuno dei due. In altre partite 40-110 + 21-28 ms.
**Guardiano** `npm run gesti-pronti-3056` (partita vera, due bracci): verde 0 costruzioni nell'azione, rosso 1.
**Resta.** Il fotogramma più lento in assoluto della partita (circa 290 ms) è uguale nei due bracci: non è questo.
**Memoria su partite di fila, guardata nello stesso giro.** Sul banco di prova la memoria sale a ogni partita (231 → 404 MB): la trattengono solo gli agganci `window.__CPM_*` accesi da `?cpmtest=1`.
Tolti quelli dalla fotografia della memoria restano 193 MB su 620 e nessuna scena delle partite finite.
