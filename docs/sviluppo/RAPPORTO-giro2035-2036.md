# Giri 2035 (PO-2262) e 2036 (PO-2263): direzione dei piazzati, il nostro portiere sui gol subiti

Richiesta (Antonio, 23/12 23:31): «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri».

## 2035: sul piazzato dell'eroe pallone, portiere e frase vanno dalla stessa parte
- Causa: la direzione della parata era sorteggiata senza guardare la scelta (src/04) e il testo la ripeteva (src/15): «Tiro angolato, rasoterra» parato, «Il portiere vola alto centro».
- Ora `versoPiazzato2035` decide un verso solo coerente con la scelta; lo usano pallone, tuffo e frase. Rosso `__CPM_NO_G2035`.
- Rigore parato di lato: il portiere scivolava in piedi 2,7 u in 0,25 s; ora si tuffa (mano a 0,28-0,5 u dal pallone). Rosso `__CPM_NO_G2035B`.
- Guardiano `rigore-verso-2035`: verde 6/6; rosso 3 frasi sbagliate su 6 e 2 rigori di lato senza tuffo.

## 2036: sul gol subito il nostro portiere si tuffa
- Misura (gi33, gi45 fallite): pallone a 1,8 u, bacino fermo (0,01 u), poi si voltava.
- Causa: il tuffo dei giri 5.83 e 7.773 trovava il posto del gesto occupato dall'inciampo di chi vince il duello. Dove partiva (gi138) il pallone attraversava il corpo (0,31 u).
- Ora al tiro il gesto è del portiere: tuffo battuto in ritardo dalla parte del pallone, poi mani alla testa (giri 2027 e 2028). Se il tiro gli andrebbe addosso va all'altro angolo. Rosso `__CPM_NO_G2036`.
- 9 azioni con gol subito filmate: tuffo in tutte, pallone mai a meno di 1,3 u dal corpo.
- Guardiano `portiere-nostro-2036` (4 scene).

Solo aspetto: esiti e probabilità non cambiano. Non provato sul telefono.
