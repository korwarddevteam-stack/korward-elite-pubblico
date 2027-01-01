# Giro 4149 · PO-4376 — La telefonata del CT non svela più l'esclusione

Regola di Antonio (31/12, giro 4026): prima della lista niente la rivela.

**Difetto, online:** «La Telefonata del CT» («Non sei nella lista per il prossimo torneo») poteva uscire prima della lista, anche mentre la Home diceva «Segui le convocazioni». Foto sul banco rallentato durante il collaudo del giro 4140.

**Causa:** l'innesco `cm_nazionale_escluso` (src/03) guardava valore, presenze e calendario, mai se la lista fosse uscita.

**Correzione:** `dopoLista4149(p)` in src/17. Il CT telefona solo se non c'è una lista in attesa e se una lista di questa stagione, o di questo ciclo di qualificazione, è già stata vista e non c'eri. Probabilità, testo e scelte invariati. Nessun campo nuovo nei salvataggi, GAME_VERSION non toccata.

**Quanto capita:** solo a chi ha almeno 5 presenze in Nazionale e un valore sotto la soglia del CT (Italia 78). Per lui la probabilità è del 4% a ogni settimana nuova: calcolo, nelle prime nove settimane (la prima sosta è alla 9) circa 31%, 1 stagione su 3, una volta sola per carriera. È un massimo: un altro momento sorteggiato prima ne prende il posto. Quante carriere arrivino in quella condizione non è misurato.

**Guardiano** `npm run telefonata-4149` (righe src/03 e src/17 della MAPPA): verde, prima della lista 0 settimane su 9 e, nella carriera vera, telefonata solo a lista vista; rosso `__CPM_NO_G4149`, 9 su 9 e telefonata anche prima.

**segui-4026 (solo il controllo):** i momenti sorteggiati risultano già visti e le finestre col solo «Chiudi» si chiudono prima di leggere il tasto finale. Nessuna soglia cambiata. Caso S dopo la correzione: 5 su 6 col banco in parallelo, la sesta col browser chiuso a metà (tetto di 180 s della mia ripetizione o crollo, non distinto). Prima: 2 su 3 da solo. Con tre prove insieme il caso S può finire il tempo prima di arrivare alla lista.

**Altri esiti:** testi-1485, mappa-unica, save-compat, tripath-chokepoint, test:logic, career-invariants, stab-nat-trigger verdi. Non girati: gate completo, partita-vera, mappa.
