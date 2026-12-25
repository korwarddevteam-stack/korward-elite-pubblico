# Giro 2308 · PO-2535 — Nei provini l'eroe ha il volto scelto alla creazione

**Sospetto** (visto solo al banco sulla 7.999.700): nei tre provini l'eroe avrebbe un volto a caso.

**Verifica, giocando dal menu** («Nuova carriera», nome, volto, primo provino, campo): confermato. Scelto il volto 1, in campo c'era il 63, lo stesso di un avversario; scelto il 72, in campo il 588. Anche altezza e peso scelti non arrivavano.

**Causa**: chi è l'eroe (`window.__CPM_EROE23`) lo dichiarava solo `CareerApp`, che nasce dopo i provini. Senza, il volto si sorteggia dal nome. E chi aveva già aperto un'altra carriera nella stessa seduta portava nei provini i dati di quella.

**Correzione**: `pubblicaEroe23` (src/01), una funzione sola chiamata da `CareerApp`, `TrialFlow` e `OffersScreen`. Nessun campo nuovo nel salvataggio. Rosso `__CPM_NO_G2308`.

**Guardiano** `npm run volto-provino-2308`: gioca dal menu con un volto cambiato a mano e con un'altra carriera già aperta; volto in campo = volto scelto, nessun altro con lo stesso volto, altezza e peso giusti.

**Foto** `giro2308-prima-dopo.jpg`: figurina scelta, prima, dopo.

**Provati**: volto-provino-2308, provini-570, provini-915, provino-1641, provino-1642, save-compat, test:logic, career-critical, teste-568, leggeri-2232, mappa-unica. Non girati: gate completo, partita-vera, sentinelle.
