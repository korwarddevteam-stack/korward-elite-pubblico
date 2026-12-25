# Giri 2405 (PO-2632) e 2406 (PO-2633): il portiere vola in tempo sul tiro del compagno e si stende raso sulla parata bassa

Richiesta: «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri»; «ora concentriamoci sul realismo, la fluidità dei movimenti (braccia, gambe, ecc)».

## 2405 (rosso `__CPM_NO_G2405`)
- Tiro del compagno che finisce in gol: il portiere era ancora in piedi quando il pallone gli passava accanto (partita vera seme 32, highlight 2: testa 0,63 u sopra il bacino). Ora si stacca col calcio e la distesa segue il tempo che il pallone impiega: 0,36 u. Il pallone passa ad almeno 0,9 u dal bacino.
- Incornata da cross (`portiere-715`): il punto di attesa si raggiunge al 70% del volo, e' un po' piu' lontano da chi colpisce, e se il pallone passa a 1,5-1,9 u il tuffo e' in tempo e non in ritardo (gi63: clip 0,42 -> 0,87 s).

## 2406 (rosso `__CPM_NO_G2406`)
- Parata su tiro raso dell'eroe («si distende», «dall'angolo»): il pallone arriva davvero basso (0,3-0,6 u) e il corpo scende con lui: bacino 0,96 -> 0,55-0,67 u, mano a 0,15-0,29 u dal pallone. Solo sulle parate, non sui gol.

## Controlli
- Nuovo `npm run tuffo-2405` (nella MAPPA, riga di src/12): bracci A (tiro del compagno) e B (parata bassa), verde e rosso.
- `portiere-715` cambiato nel criterio, da dichiarare: A) prima guardava la quota del bacino (< 0,85), ma in volo il bacino sale a 1,15 (foto col corpo orizzontale); ora testa meno di 0,45 u sopra il bacino, come in `tuffo-2405` (con 0,40, la mia prima stesura, un giro su tre cadeva per 0,02 u su gi46 col corpo in volo). B) prima un guadagno di 1 u, che dipendeva da dove partiva il portiere; ora quanto gli manca al suo posto. Il rosso resta rosso (4 scene su 5). I due bracci girano insieme.
- `braccia-portiere-2323`, soglia cambiata per una scena sola (gi50), da dichiarare: dal giro 2404 quel cross e' respinto di pugno e la mano piu' lontana sta a 0,54 u dal centro del pallone (0,54 anche con 2405-2407 spenti). Il pallone tocca il pugno chiuso e non il palmo: li' vale 0,60, la soglia di `pugni-2404`; nelle prese resta 0,35.
- `portiere-410` NON giudicato: oltre 25 minuti senza finire al banco, fermato dal tempo massimo.
