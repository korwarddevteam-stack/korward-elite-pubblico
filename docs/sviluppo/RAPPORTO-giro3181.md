# Giro 3181 · PO-3408 — Riunione in cerchio: passi e urlo senza scatti

**Cosa vede chi gioca.** Nello spogliatoio, quando la squadra si riunisce in cerchio, i compagni camminano senza che il piede scatti a ogni passo, e all'urlo il pugno sale senza che la mano salti.

- **Causa dei piedi.** La regola che appoggia i piedi (giro 1718) sapeva che camminava solo chi va verso la porta: i compagni diretti al cerchio erano trattati come fermi, il piede restava indietro e poi scattava.
- **Causa della mano.** Il pugno dell'urlo partiva a 0,3 s dalle braccia alzate, che ci mettono 0,4 s: tre pose mescolate insieme, e la destra cambiava strada.
- **Correzione (src/16).** Chi va al cerchio e' dichiarato in cammino fino a 0,4 s dopo l'arrivo, col passo alla velocita' vera della clip; il pugno parte 0,2 s dopo, a braccia arrivate, e sfuma in 0,8 s.
- **Misura.** Cambio di passo massimo fra due fotogrammi a 1/30 s: piedi 16,5 → 6,6 cm; mani 20,4 → 9,4 cm (sei riprese su sei).
- **Guardiano.** `npm run passi-cerchio-3181` (~45 s), rosso `__CPM_NO_G3181`.
- **Prove.** passi-1718, cerchio-2350, mani-cerchio-3177, primo-passo-3179, passo-ginocchio-3163, ginocchio-2769, mani-saluto-3180, mano-scatti-3147, testa-scatti-3148, fluidita-2224, mani-alzata-3176, spogliatoio-854 (completo), mappa-unica.
- **Non girati.** gate, partita-vera, sentinelle, spalle-146, pelle-240, memoria: al treno.
