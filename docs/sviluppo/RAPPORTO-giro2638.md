# Giro 2638: dopo la rincorsa ci si ferma, non si torna indietro

Voce nuova (PO-2865): quando l'avversario salta l'eroe e lui lo rincorre, a fine corsa si ferma dov'e' invece di voltarsi e tornare indietro.

- **Sintomo** (partite vere semi 146, 149, 160, 171, primo highlight): nell'ultimo secondo l'eroe era inquadrato di schiena.
- **Causa**: la rincorsa (giro 1495) ha un limite di 7 u; di slancio l'eroe lo superava, si voltava e ci tornava camminando (1,2 u su gi129, 3,8 u su gi135). La camera non faceva in tempo a girargli davanti.
- **Correzione**: src/12, blocco del 1495: superato il punto di arrivo, il bersaglio diventa dove si trova (`_r2638`). Nessun tocco alla camera.
- **Misura**: fotogrammi del finale di schiena, su 35: 26 e 23 prima, 0 in 4 partite su 4 dopo. Ritorno indietro al banco: 1,22 e 3,85 u prima, 0 dopo.
- **Guardiano**: `npm run rincorsa-2638`; rosso `__CPM_NO_G2638`.
- Non girato: gate completo (lo fa il treno).
