# Giro 1807 · PO-2034 · Il tiro del compagno si vede

Voce nuova (Antonio, 24/12): «Migliora le conclusioni dei compagni, a volte sono sbilenche, non chiare e fanno movimenti strani con le gambe». Qui solo la camera; i gesti sono dell'altro lavoro.

**Causa**: dopo il passaggio riuscito la camera restava dietro l'eroe e il compagno riceveva e tirava a 20-25 u, minuscolo in cima allo schermo.

**Correzione** (rosso `__CPM_NO_G1807`, src/12)
- Partito il pallone, con lo stacco nero di sempre e a nero pieno, la camera va 10 u dietro al compagno sulla retta della porta. Si mira a meta' angolo fra compagno, porta e portiere.
- Se il portiere para, la mira sta fra porta e portiere (che e' gia' uscito a x 41) e l'ottica stringe su di lui; poi si torna all'eroe come nel giro 1801.
- La regia coperta non chiede piu' un secondo nero a meta' del tiro: succedeva anche sui cross (camera del giro 1281).
- Il compagno inquadrato resta disegnato: il roster degli highlights lo spegneva quando il pallone si allontanava. La freccia dell'eroe non entra in quel quadro.

**Misura** (gi25, 26, 47, 57; dalla ricezione al tiro): compagno alto 0,06-0,08 dello schermo prima, 0,20 dopo; pallone, portiere e almeno un palo nel quadro dal 95% in su; finale sull'eroe 0,26.

**Limiti**: sui cross la camera e' ancora quella del giro 1281 (alta), da avvicinare nel prossimo giro. Fluidita' su scheda grafica vera non misurabile qui.

**Controlli**: `compagno-1807` verde + rosso; `parata-948` (braccio verde, 6 parate), `freccia-1276` e `finale-1801` (ora col 1807 spento nei due bracci: provano il percorso senza stacco), `cross-finale-1802` verdi.
