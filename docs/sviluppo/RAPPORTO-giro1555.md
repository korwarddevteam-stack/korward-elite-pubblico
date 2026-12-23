# RAPPORTO giro 1555 — testi di fine partita contro i fatti

Mandato del coordinatore (23/12, blocco 1555-1559 / PO-1782-1786): coerenza fra testi e fatti nelle schermate di fine
partita e in conferenza stampa, stesso metodo del 1514. Correggere solo frasi false o fuori luogo riprodotte.

## Come si e' misurato
Sonda nuova `tests/visual/misura-fine-1555.mjs` (env CLUB, OVR, NOME, N, SEED, OUT): carriera sintetica, gare di campionato
giocate dal vivo (autoplay seminato), poi ogni schermata dopo il fischio letta e registrata fino alla Home, coi fatti accanto
(risultato, marcatori e minuti dal tabellone, pagelle del motore, ora del calcio d'inizio, classifica, ultime 5).
Prima della correzione: 23 partite in 3 carriere (Felsineo p74 OVR 74, FC Milano p86 OVR 83, Cittadino p52 Lega B OVR 65).

## Frasi false trovate e corrette
1. **«Migliore in campo» a caso.** `generateLocalPressAnalysis` (src/09) metteva l'eroe solo con 2 gol / 2 assist / voto 8,
   altrimenti un compagno sorteggiato dalla rosa: 21 partite su 23, anche quando l'eroe aveva segnato l'unico gol della gara.
   Ora la partita (src/15) passa al giornale il voto piu' alto delle pagelle del motore (`motm1555`): l'eroe, un compagno
   o un avversario (col nome della squadra, «Pinto · CAP»). Senza pagelle resta la regola di prima.
2. **«Serata perfetta» di pomeriggio.** La curva diceva «serata perfetta» (e il mister «stasera», il titolo del derby
   «che serata», la sconfitta in Nazionale «non era la nostra serata») anche in gare delle 14 e delle 15: 10 volte su 13.
   Ora la partita passa `kickoffHour`; prima delle 18 si dice «giornata» / «oggi».

## Controllato e giusto
«La tua scelta al 51' → un gol fatto e un gol subito fino al 76'» coincide coi minuti dei gol; momenti chiave, tabellino,
classifica dopo la giornata, «Prossima partita», obiettivi di stagione coerenti coi fatti nelle 23 partite.

## Guardiano
`npm run fine-1555` (~30 s): A nessuna «serata/stasera» in 40 analisi delle 15, almeno una alle 21; B migliore in campo =
quello passato dalle pagelle (compagno, avversario, eroe); C la partita passa ora e pagelle (statico).
Verde 3/3. Rosso `CPM_ROSSO=1` (arma `__CPM_NO_G1555`): A 27/40 «serata» alle 15, B sempre un compagno a caso → rosso.

## Prova su partite vere dopo la correzione
8 partite (Felsineo seme 1556, Cittadino Lega B seme 1557): «Migliore in campo» uguale al voto piu' alto delle pagelle
del motore in 7 su 7 schermate lette (una non letta dalla sonda): 5 avversari col nome della squadra, un compagno, l'eroe
col suo 8. Due vittorie con «giornata perfetta», nessuna «serata» fuori posto. Il nome delle pagelle arriva in maiuscolo:
si scrive con l'iniziale maiuscola («Robustelli · CAP»).
Voce nuova (non corretta, e' il motore): in 6 partite su 8 il voto piu' alto e' di un avversario, con voti 8,1-9,2.

## Fuori ambito
Conferenza stampa e domande dell'intervista: prossimo giro del blocco. GAME_VERSION non toccato (rilascio automatico).
