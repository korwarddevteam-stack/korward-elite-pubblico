# Giro 1124 (PO-1355, numero provvisorio) — portiere-410 rosso sul runner: era lo strumento

**Sintomo (treno notturno):** braccio C del verde «2 difetti su 9 giudicate». Sul banco a velocità normale 0 su 8 (giro 1122).

**Riprodotto:** `misura-410.mjs` con dt di scena alterno (`CPM_FLAG=__CPM_DTALT503`, come un runner conteso) e 4 pagine in parallelo,
12 scene centrali: «contatto a 0,09 s d'arco (fine arco)», pallone a 2,9-4,6 u dal portiere, in 1, 4 e 3 scene su 12 in tre corse.

**Causa (registro fotogramma per fotogramma):** il registro arrotonda `arcT` a 2 decimali. Nel primo istante dell'esito il rallentatore
vale ~0,28: un fotogramma breve (1/60 s) fa avanzare l'arco di ~0,005 s, `arcT` resta uguale al centesimo (0,04 → 0,04) mentre il
pallone si muove (bx 39,4 → 39,8). La sonda prendeva «arcT uguale al fotogramma prima» per la fine dell'arco e misurava il
«contatto» lì, a 7 u dalla porta. Nessun difetto del gioco.

**Correzione (solo strumento, `misura-410.mjs`):** fine arco = `arcT` fermo **e** pallone fermo (bx, bz, by entro 0,05 u).
Rosso dello strumento: `CPM_NO_M1124=1`.

**Misura dopo:** stessa prova sotto carico, 0 «fine arco» in 2 corse su 12 scene.
Guardiano intero sul banco: VERDE braccio C 0 su 9, braccio L 0 su 21; ROSSO (`__CPM_NO_G410`) C 12/12, L 18/18 → ✅.
