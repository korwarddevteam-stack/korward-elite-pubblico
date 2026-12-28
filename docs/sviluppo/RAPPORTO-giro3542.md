# Giro 3542 / PO-3769: il motore espelleva l'eroe senza dirlo

**Richiesta.** Antonio, 27/12 (riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili». Trovato guardando le partite intere.

**Difetto.** Partita vera, seme 522: novanta minuti senza una sola azione dell'eroe. La schermata lo dava in campo e il mister gli chiedeva ancora cosa fare.

**Causa.** Al 4' il motore del possesso (`_cart913`, src/14) da' il rosso diretto all'eroe: da li' lo considera fuori. La partita giocata pero' riconosce solo i cartellini presi dall'eroe nei suoi falli (src/15, 7.137), quindi non diceva niente. E' raro: nelle simulate 0,001 rossi dell'eroe a partita (1 su 680 circa); la frequenza nella partita giocata non e' stata misurata.

**Correzione.** Solo nella partita giocata (`brainLive`): il rosso diretto va al compagno di movimento piu' vicino, la squadra resta in dieci come prima e nessun sorteggio si aggiunge; il secondo giallo del motore all'eroe resta un giallo. Nelle simulate nulla cambia: li' il rosso dell'eroe si conta davvero.

**Misura dopo.** Seme 522: espulso Howard al 4' (prima l'eroe), l'eroe torna ad avere le sue azioni (prima zero fino al fischio).

**Guardiano.** `npm run espulso-nascosto-3542` (~1 min), rosso `__CPM_NO_G3542`.

**Resta.** Un giallo dato dal motore all'eroe nella partita giocata non entra nel suo conto dei cartellini: visto nel codice, non toccato.

**Verdi.** espulso-nascosto-3542 (anche dopo l'unione con 7.999.797), bilancio-310, cartellino, cronaca-1390, simula-1520, motore-1336 (rosso sotto carico per un confronto di tempi, 0,87 su 0,85; rifatto da solo verde), test:logic, mappa-unica; dopo l'unione anche limite-porta-3541, battuto-largo-3540, rincorsa-corpo-3539, padrone-visibile-3487.

**Non girati.** Gate completo, partita-vera, career-critical. gol-eroe-154 e replay non conclusi: tempo scaduto.
