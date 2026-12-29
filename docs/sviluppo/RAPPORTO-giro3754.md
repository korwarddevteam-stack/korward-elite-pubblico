# Giro 3754 · PO-3981 — La sala stampa resta pronta anche da infortunato

**Trovato** col robot (4 GB, processore a metà): infortunato appena arrivato nel club nuovo, «Vai in sala stampa» si apriva in 3,9 s.

**Causa.** Il tasto resta sulla Home anche da infortunato, ma la preparazione della sala si fermava con l'infortunio (serve alle interviste prima della partita) e quella già pronta veniva buttata.

**Correzione** (src/18). Da infortunato la sala della presentazione si prepara lo stesso; le interviste legate alla partita restano ferme.

**Guardiano** `npm run sala-infortunato-3754`, processore a metà: dal tocco alla sala prima 5,4 s (rosso `__CPM_NO_G3754`), dopo 0,33 s.

**Verdi:** presentazione-sala-3685, sala-fila-3711, sala-zona-3713, sala-chiave-3742, apertura-stampa-3655, mister-cerca-3743, pronta-3504, design-system, test:logic, mappa-unica. Telefono vero non misurato.
