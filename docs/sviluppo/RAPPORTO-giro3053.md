# Giro 3053 · PO-3280 — Al fischio d'inizio il pallone sta al centro

**Domanda (coordinatore, 26/12):** `battito-264` rosso a tratti: al 1' una giocata è «tackle» nei soli salienti e «pass» nella partita
intera. Viene dal gioco o dalla prova?

**Risposta: dal gioco.** La prova aveva ragione.

**Causa misurata.** La prima riga del 1' si sceglie da dove sta il pallone. Il motore del possesso nasce dentro l'aggiornamento del
cronometro. React lo esegue subito se il componente è libero, oppure dopo il battito se ha altro da disegnare. Nel secondo caso il
pallone passava prima per la vecchia deriva (senza motore) e andava da 50,50 a 35,49: ripiegamento invece di centrocampo.
Su 15 avvii con lo stesso seme: 35,49 in 9 su 9 nei soli salienti, in 4 su 6 nella partita intera.
Non dipende dal giro 2986: succede anche sulla 748.

**Correzione (`src/15`).** Nel primo battito senza motore il pallone resta dov'è. Rosso `__CPM_NO_G3053`.

**Effetto per chi gioca.** Cambia solo la prima giocata del 1' quando prima usciva quella sbagliata. Risultato e scene erano già uguali.

**Guardiano nuovo** `npm run avvio-3053`: 8 avvii (4 interi, 4 a soli salienti), 1 sola sequenza; rosso diverso 2 su 2.

**Controlli girati (tutti verdi, col rosso che cade):** `battito-264` (3 coppie su 3 identiche), `passaggio-476` (258 voci uguali, 2-1;
convalida anche il controllo C aggiornato nel 2986), `campo-2986`, `salienti-2987`, `avvio-3053`.
**Non girati:** gate completo, partita-vera, mappa intera.
**Aperto:** la voce di diagnosi «candidate» al 31' che a volte cambia in `passaggio-476` non è uscita in questa corsa; causa non trovata.
