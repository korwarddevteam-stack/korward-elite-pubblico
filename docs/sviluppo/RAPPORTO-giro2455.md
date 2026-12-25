# Giro 2455 · PO-2682 · Lo stemma si legge anche sulle maglie a righe

Richieste: «logo del club sulle maglie e tute?» e «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** Lo stemma ha dentro le stesse righe della maglia: a qualche passo di distanza si perdeva nella stoffa e la sigla diventava una macchia.

**Correzione** (`src/12`, `_disegna1838`, solo sul petto): i 100 club a righe o cerchi hanno un filo chiaro fuori dal giro scuro e la sigla piu'
grande, bianca, su una fascia scura del colore del club. Schermate, quadro della firma, sedili e maglie senza righe: invariati (stessa impronta
della tela). Stessa tela 128x128, nessun costo in piu'. Interruttore `__CPM_NO_G2455`.

**Guardiano** `npm run stemma-righe-2455` (20 s), alla distanza delle scene: stacco della sigla peggiore 1,42 e a meta' 1,84 (prima 0,01 e 0,52);
stacco del bordo peggiore 104 su 255 (prima 2).

**Prove verdi**: stemma-righe-2455, stemma-1838, stemma-1992, sponsor-1925, maglia-scene-2451, mappa-unica.
**Non girati**: gate completo, partita-vera, sentinelle.
**Visto, non toccato** (area sponsor): sul bianconero, da lontano, la scritta dello sponsor diventa una macchia grigia con lo stesso meccanismo.
