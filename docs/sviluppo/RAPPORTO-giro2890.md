# Giro 2890 · PO-3117 — La giacca del presidente

**Si vedeva:** alla firma del contratto la giacca del presidente sembrava un cardigan: un bordo largo uguale dallo scollo in giù, nessuna tacca, nessun colletto della camicia, stemma appoggiato sul bordo.

**Causa:** il disegno seguiva l'angolo attorno al busto. Salendo verso il collo l'angolo si stringe e ogni forma si deforma.

**Correzione (`src/12`, `strati1902`, `_g2890`):** la giacca si disegna sul piano del petto (distanza dal centro e altezza, stessa unità): risvolti che si allargano fino alla punta, tacca, collo, colletto della camicia, nodo a trapezio, cravatta a righe continue, fazzoletto piegato, bottoni tondi. Lo stemma sta fuori dal risvolto ed è più piccolo (uniform `d1838`, a zero per tutti gli altri: nessun programma grafico in più). La trama della sola giacca è a 1024 (prima 512, circa 4 MB in più nella scena); la mappa di lavoro si libera subito.

**Guardiano:** `npm run giacca-risvolti-2890` (~20 s): il risvolto in alto è 2,2 volte quello in basso (prima 1,1; soglia 1,7), due corpi, due lati. Rosso `__CPM_NO_G2890`: cade.

**Guardiani ritoccati:** giacca-chiusura-2857 e cuciture-abiti-2856 giudicano la giacca col disegno di allora (soglie invariate, rossi rifatti: cadono).

**Provati, verdi:** quelli sopra, giubbotto-cucitura-2854, camice-2717, stemma-1838, stemma-1992 (da solo; sotto carico non giudicava), stemma-righe-2455, abito-581, pieghe-maniche-2860, riga-tuta-2861, maniche-2014, mani-pulite-2666, mappa-unica. programmi-2194 era già rosso: 64 contro 68, invariato.

**Non giudicato:** persone-1902 (interrotto per tempo). **Non girati:** gate, partita-vera, sentinelle.
