# Giro 2864 · PO-3091 — La linea del tiro resta libera finché il pallone vola

Richiesta di Antonio (25/12): «rendere più naturali le conclusioni».

**Misurato** su nove partite intere (semi 841-849). I tiri dell'eroe partono tutti da almeno 11 m dalla porta. Restava un difetto: in 6 tiri su 16 il pallone passava a meno di 1 m da un
compagno, e a volte lo attraversava (seme 846 h4: 0,09 u; seme 845 h4: 0,69 u).

**Cause.** La corsia del giro 2849 valeva solo per i primi 9 u e si chiudeva 0,25 s dopo il calcio, col pallone ancora in volo. Il lato in cui scostarsi si decideva prima che l'eroe si muovesse.
Un compagno lanciato a 7,7 u/s attraversava la linea per inerzia.

**Correzione** (src/12, stesso blocco del 2849, rosso `__CPM_NO_G2864`). La corsia vale fino alla porta e fino alla fine del volo, sulla linea vera dai piedi al bersaglio; il lato è quello dove il compagno
si trova adesso; la parte di corsa che attraversa la linea si smorza subito. Chi ha un compito nella scena non si tocca. Esito, probabilità e durata non cambiano.

**Anche** (src/05): se il compagno colpisce di testa la frase non dice più «calcia», dice «conclude».

**Misura.** 0,09 → 2,72 u (846 h4) · 0,69 → 2,48 u (845 h4) · 0,92 → 2,29 u (848 h6).

**Guardiano.** `npm run corsia-volo-2864` (testimone `__CPM_G2864`).

**Fuori ambito.** Punizioni dirette e avversari sulla linea.

**Nota di versione.** Quando tiri, i compagni lasciano libera la linea fino alla porta: il pallone non passa più attraverso di loro.
