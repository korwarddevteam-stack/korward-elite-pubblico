> Numero assegnato dal treno: giro 1158, PO-1384 (nel ramo provvisorio 1149, PO-1375: il 1149 è la Rosa). Solo sonda, nessuna nuova versione.

# Giro 1149 (PO-1375, numeri provvisori: li conferma il treno) · passaggio-795 rosso sul runner: strumento

Fonte: giro 1133 sez. D, runner: «(F3) ricevente di gi38 uguale NO (9/8/8)» → «il bersaglio del passaggio cambia fra due corse».
Causa: nel braccio (F) la sonda aspetta 3,5 s di orologio nella scelta di gi38 (servono al timer di ripiego dell'esultanza della scena
prima) con la scena viva: quanta scena passa in 3,5 s dipende dai fotogrammi al secondo, quindi le posizioni dei compagni al momento della
scelta (e chi riceve, scelto sulle posizioni vive) cambiano col carico. Nel gioco vero chi riceve dipende da quando tocchi: e' giusto.
Correzione (solo sonda): durante i 3,5 s la scena e' ferma (__CPM_FROZEN); il timer dell'esultanza corre lo stesso. CPM_NO_FERMO1149=1 = com'era.
Misure:
- CPU x6, com'era: F3 9/8/8 ROSSO (riprodotto il runner). Dopo: F3 8/8/8, F1 0/3, F2 sul punto 3.
  (A CPU x6 il braccio (C) resta «non giudicato»: i compagni non si spostano in tempo; sul runner era giudicato. Non toccato.)
- velocita' normale: VERDE (F3 9/9/9, F1 0/3).
