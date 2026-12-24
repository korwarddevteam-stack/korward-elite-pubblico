# Giro 1667 — Europeo fino agli ottavi e avvisi ripetuti

Seconda carriera vera (Italia, FC Felsineo, OVR 92, due stagioni, sonda `misura-racconti-1480`): Coppa delle Nazioni (4 gare),
qualificazioni dell'Europeo (prima nel girone con 12 punti), gironi passati (4 punti), ottavi persi. Torneo coerente: giornate,
punti, «PROSSIMA · EUROPEO · OTTAVI», nessun pareggio nei KO. L'eroe, infortunato alla settimana 37-38, non ha presenze
nelle gare dell'Europeo (giusto: giocate senza di lui). La card «la fase finale si gioca in estate» sparisce dopo la prima
gara dei gironi (giro 1666 verificato sul gioco vero).

## Difetti trovati e corretti
1. **Un avviso già letto tornava la settimana dopo e sembrava un infortunio nuovo.** «🟡 Contusione in partita! Stop: 1
   settimana.» nato e mostrato alla settimana 38, rimesso in coda quando si è aperta una scena, rivisto alla 39 dopo una gara
   dell'Europeo giocata senza di te. Misurato col nuovo testimone di sola sonda `__CPM_TOAST1667` (settimana di nascita e
   settimana corrente di ogni avviso a schermo). Ora un avviso già a schermo e rimesso in coda (`visto1667`) si rivede solo nella
   stessa settimana; quelli mai visti (giro 247: premi dopo l'intervista) restano fino alla settimana dopo. src/18 `_drainNotif`.
2. **«Primo posto, 0 punti su FC Rossoneri»** nella volata scudetto a pari punti (S2 W34-35): ora «Primo posto a pari punti con
   FC Rossoneri». src/18 `storyChapter`.

## Guardiano
`npm run testi-1667` (verde + rosso `__CPM_NO_G1667`): capitolo vero `storyChapter` a pari punti e a +2; avviso già visto e
rimesso in coda scartato la settimana dopo, quello mai visto mostrato. Verdi anche testi-1666, testi-1664, testi-1665, storia-355,
toast-247, toast-intervista-247, toast-scena-1307, toast-scene-1308, test:logic. Non girati: save-compat (nessun campo salvato
nuovo), griglia-mobile, design-system.

La sonda annota ora gli infortuni dal campo vero (`injured`/`injuryWeeks`; prima leggeva un campo che non esiste) e gli avvisi a schermo.

Voci nuove: la «volata scudetto» esce ogni settimana da W30 (5 capitoli quasi uguali nel diario, S2 W34-38): regola del 7.164,
non toccata. L'eliminazione all'Europeo la racconta solo un avviso, nessuna riga nel diario.
