# Giro 2367 (PO-2594): la barriera salta in tempo, il tocco corto arriva al compagno

**Nota di versione:** sulle punizioni la barriera salta più in alto e nel momento giusto, e il tocco corto arriva al compagno, che calcia, invece di attraversare gli avversari.

- **Segnalazione:** collaudo della 7.999.709, scena «Punizione, muro a 9 metri» (gi81, seme 22): la barriera «quasi non salta». Il giro 2365 era già dentro.
- **Misura prima:** piedi a 0,42-0,57 u quando passa il pallone, con la cima 30-130 ms dopo. Tocco per il compagno: il pallone attraversava un uomo della barriera (0,3 u dal suo centro, quota 0,73) a 47-52 u/s e si fermava dove non c'era nessuno entro 10 u.
- **Correzione (src/12):** la barriera si carica 0,12 s prima del calcio, salta 0,47-0,57 u (i piedi, raccolti, arrivano a 0,62-0,75) ed è in cima quando passa il pallone. Il tocco riuscito va rasoterra, a 17 u/s, al compagno libero di lato, che riceve e tira. Se non c'è un compagno libero, o il tocco fallisce, il pallone scavalca la barriera a non più di 22 u/s.
- **Interruttore:** `__CPM_NO_G2367`. **Guardiano:** `npm run barriera-tempo-2367`.
- **Controllo corretto:** `barriera-vera-439` giudicava anche i primi fotogrammi, sotto lo stacco nero, prima che il pallone fosse sul punto. Soglie invariate.
- **Non cambia:** esiti e probabilità.
- **Seconda parte (rosso `__CPM_NO_G2367B`):** dopo l'unione con la 7.999.710 `corpo-tiro-2314` contava 3-4 scatti del braccio di chi tira (24-30 gradi in un fotogramma). Causa: al cambio fra corsa e scatto la clip che entra stava in un altro punto del passo. Ora parte dallo stesso punto: 0-1 scatti.
- **Terza parte (rosso `__CPM_NO_G2367C`):** nella partita v603-1 di `barriera-vera-439` un avversario fuori dalla barriera era a 9,04 m dal pallone al momento della scelta. La distanza di 10,15 m (giro 418) valeva solo a corpi congelati: ora vale fino al calcio.
