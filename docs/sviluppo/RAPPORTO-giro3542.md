# Giro 3542 / PO-3769: il motore espelleva l'eroe senza dirlo

**Richiesta.** Antonio, 27/12 (riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili». Trovato guardando le partite intere.

**Difetto.** Partita vera, seme 522: novanta minuti senza una sola azione dell'eroe. La schermata lo dava in campo e il mister gli chiedeva ancora cosa fare.

**Causa.** Al 4' il motore del possesso (`_cart913`, src/14) da' il rosso diretto all'eroe: da li' lo considera fuori. La partita giocata pero' riconosce solo i cartellini presi dall'eroe nei suoi falli (src/15, 7.137), quindi non diceva niente. E' raro: nelle simulate 0,001 rossi dell'eroe a partita (1 su 680 circa); la frequenza nella partita giocata non e' stata misurata.

**Correzione.** Solo nella partita giocata (`brainLive`): il rosso diretto va al compagno di movimento piu' vicino, la squadra resta in dieci come prima e nessun sorteggio si aggiunge; il secondo giallo del motore all'eroe resta un giallo. Nelle simulate nulla cambia: li' il rosso dell'eroe si conta davvero.

**Misura dopo.** Seme 522: espulso Howard al 4' (prima l'eroe), l'eroe torna ad avere le sue azioni (prima zero fino al fischio).

**Guardiano.** `npm run espulso-nascosto-3542` (~1 min), rosso `__CPM_NO_G3542`.

**Resta.** Un giallo dato dal motore all'eroe nella partita giocata non entra nel suo conto dei cartellini: visto nel codice, non toccato.

