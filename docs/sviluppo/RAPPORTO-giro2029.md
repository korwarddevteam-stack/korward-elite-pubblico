# Giro 2029 · PO-2256 · Il piede d'appoggio del portiere non scivola

Richiesta: Antonio 23/12 «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri»; 24/12 «Spingi».

- **Difetto misurato:** Nella presa comoda, nei passi di lato e nelle uscite il piede a terra faceva 0,6-0,65 della strada del corpo. Cause: gambe che partivano in ritardo sul corpo, corsa all'indietro a cadenza troppo lenta, frenata solo all'ultimo.
- **Correzione (src/12):** Stima della velocita' e miscela piu' pronte, cadenza x1,4 della corsa all'indietro, frenata nell'ultimo 35%, piede piu' basso tenuto fermo sul prato con l'IK dei passi del giro 469 (massimo 0,5 u). Solo il portiere.
- **Misura:** Strada del piede / strada del corpo 0,29 contro 0,59 col rosso. Nessuno scatto nuovo oltre quelli gia' presenti.
- **Guardiano:** `npm run piedi-portiere-2029`; rosso `__CPM_NO_G2029`.
- **Invariati:** esiti, probabilita', salvataggi. Non provato sul telefono.
