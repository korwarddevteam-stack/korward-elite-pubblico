# Giro 3180 · PO-3407 — Presentazione: le mani dopo l'applauso

**Cosa vede chi gioca.** Alla presentazione della squadra, finito l'applauso, le mani scendono senza scatto.

- **Causa.** L'apertura delle mani del battito restava a pieno valore fino all'ultimo e cadeva a zero quando partiva il saluto; allo stop della clip del saluto tornava per un fotogramma la posa di prima.
- **Correzione.** `_lascia3180` (src/16) toglie l'apertura in rampa mentre entra il saluto (`_batte1618`, src/12, la legge); `_salutoClip240` tiene la posa quando ferma la clip.
- **Misura.** Cambio di passo massimo della mano fra due fotogrammi a 1/30 s: 14,8 → 5,0 cm.
- **Guardiano.** `npm run mani-saluto-3180` (~25 s), rosso `__CPM_NO_G3180`.
- **Prove verdi.** applauso-3164, applauso-1618, saluto-1881, gambe-serata-2833, mano-scatti-3147, serata-261, presentazione-225 (braccio verde), presentazione-142, testa-scatti-3148, mappa-unica.
- **Non girati.** gate, partita-vera, sentinelle, spalle-146, pelle-240, memoria: al treno.
