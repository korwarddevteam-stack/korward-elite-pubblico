# Giro 3046 · PO-3273 — volti a metà definizione solo sui telefoni lenti

**Richiesta (Antonio, 26/12):** «spingi sulle ottimizzazioni».

**Causa misurata.** Partita intera a processore 4 volte più lento: la preparazione dei volti (`_cuoci470g`) è il 26% del lavoro fra le azioni. Un volto costa circa 4 s di processore; al fischio ne erano pronti 2 su 25.

**Correzione** (`src/16`, blocco «giro 3046»). Se una cottura intera su quel telefono è costata più di 2,4 s (banco a piena velocità: circa 0,8-1,0 s), gli altri volti della partita si cuociono a 256² invece di 512². L'eroe resta sempre intero, e così ogni volto fuori dalle fasi della partita. Le coperture (forma dei capelli, ciocche) sono consegnate a 512². Sul disco la versione piccola ha una chiave sua («|b») e quella intera vince sempre. Stesso codice di cottura: nessuna modifica dentro `_cuoci470g`.

**Misure, partita vera, processore ×4, 150 s dal fischio**

| | prima (rosso) | dopo |
|---|---|---|
| processore per volto | 3.954 ms | 1.225-1.494 ms |
| volti pronti su 25 | 8 | 16 e 19 (due corse) |
| fotogramma mediano fra le azioni | 50 ms | 67 e 50 ms (due corse, il banco oscilla) |

Il fotogramma mediano non migliora mentre i volti si preparano: la preparazione finisce prima. Quanto prima, fino all'ultimo volto, non è stato misurato.

**Cosa si vede.** Confronto su sei figurine: alla distanza degli highlights quasi indistinguibili, da molto vicino leggermente più morbidi. Scarto medio di colore 1,9-3,0 su 255.

**Guardiano** `volti-lenti-3046` (telefono buono · lento · disco · rosso): verde. Rosso `__CPM_NO_G3046`. Sul banco (`?cpmtest=1`) il giro è spento salvo `__CPM_BASSO3046=1`.

**Limiti.** La soglia di 2,4 s è scelta sul banco: su quali telefoni veri scatti non posso confermarlo.
