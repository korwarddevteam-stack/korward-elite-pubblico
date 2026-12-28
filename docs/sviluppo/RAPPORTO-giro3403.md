# Giro 3403 · PO-3630 — Il passaggio aspetta il pallone

**Richiesta.** Gesti e preparazione più naturali negli highlights dell'eroe.

**Difetto.** Partita vera, seme 488 hl 3 «Dai e vai corto» (scena di inserimento: alla scelta il pallone è di un compagno a 17 u): l'eroe calcia subito a vuoto e parte in corsa; il pallone gli arriva alle spalle quando se n'è già andato e prosegue da solo verso il compagno.

**Causa.** Il volo del pallone lontano verso il piede (giro 53/274) trattiene la partenza dell'arco, ma non il gesto né la corsa del passaggio: la clip corta finiva a 0,46 s, il pallone arrivava a 0,53 s.

**Correzione.** `src/12`, solo passaggi dell'eroe armati col pallone oltre 4 u: gesto fermo al primo fotogramma e corsa ferma finché il pallone è lontano, poi calcio al contatto e corsa. Il pallone arriva rasoterra (28 u/s invece di 32, altezza al massimo 0,5 u) tranne che sul lancio alto. Il calcio parte circa 0,3 s dopo nelle sole scene col pallone lontano. Rosso `__CPM_NO_G3403`.

**Misura dopo.** Distanza minima eroe-pallone nel primo secondo: da 1,91 u (eroe già avanti di 3,5 u) a 0,82 u (eroe fermo sul posto).

**Guardiano.** `npm run calcio-attende-3403`.

**Verdi.** calcio-attende-3403, dopo-passaggio-3204, gamba-passaggio-3295, compagno-cede-3402, passaggio-piedi-3253, palla-bassa-3263, uno-due-1566, lancio-riparte-3378, test:logic, mappa-unica, passaggi-576.

**Rosso.** salti-274 «sonda cieca»: nelle sue due partite fisse nessuna conclusione parte col pallone lontano (salti 0, colpi di testa provocati a posto).

**Non girati.** Gate completo, partita-vera.
