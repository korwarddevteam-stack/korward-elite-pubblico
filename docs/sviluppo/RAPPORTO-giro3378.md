# Giro 3378 (PO-3605): dopo il lancio l'eroe riparte subito

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili» e «la preparazione dei gesti in generale».

**Difetto misurato** (partita vera, seme 482 hl 2, «Lancio smarcante»). Calcio a 0,45 s dalla scelta, piede di nuovo a terra a 0,95 s, ma l'eroe avanzava a 2,4 u/s quasi in piedi fino a 1,45 s, poi scattava a 8 u/s.

**Causa.** La clip del lancio (`lancio576`) teneva il corpo fino alla sua fine, 0,9 s dopo il calcio. Quella del passaggio corto finisce 0,15 s dopo.

**Correzione** (src/12). La posa del lancio si scioglie quando il piede torna giù (0,88 s di clip), una volta per calcio. Rosso `__CPM_NO_G3378`. Durate dell'azione, pallone ed esiti invariati.

**Misura dopo.** Fra 0,5 e 1,15 s dalla partenza del pallone l'eroe percorre 4,2 u invece di 2,5.

**Scartato.** Lo stesso sul cross: al banco (gi16, gi84) il corpo corre già a circa 5 u/s e la modifica lo rallentava un po'.

**Guardiano** `npm run lancio-riparte-3378` (verde e rosso, circa 45 s).

**Verdi:** lancio-riparte-3378, dopo-passaggio-3204, gamba-lancio-3262, gamba-passaggio-3295, passaggio-piedi-3253, campanile-vicino-3377, test:logic, mappa-unica.

**Non girati:** gate completo, partita-vera, passaggi-576 (circa 8 minuti).
