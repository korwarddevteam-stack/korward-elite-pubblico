# Giro 3742 · PO-3969: la sala della presentazione resta pronta nella settimana della partita chiave

**Trovato** dal robot al ritmo di una persona (4 GB, processore a metà), arrivati in un club nuovo: «Vai in sala stampa» si apriva in 4,6 s anche se la sala era già stata preparata.

**Causa.** Con la riunione tecnica da preparare la Home smetteva di volere la sala: dopo 18 s la buttava, e l'ufficio del mister ne prendeva il posto. Il tasto però restava lì.

**Correzione** (src/18, src/16). Se la riunione ha già il suo posto e ce n'è un secondo, la sala resta, oppure si mette in fila; l'ufficio aspetta che la fila si svuoti. Con 2-3 GB (un posto solo) non cambia niente: vince la riunione. Rosso `__CPM_NO_G3742`.

**Guardiano** `npm run sala-chiave-3742`, dal tocco alla sala visibile: prima 4,1 s, dopo 0,4 s; la riunione è pronta in 13 s in tutti e due i casi.

**Verdi:** sala-fila-3711, presentazione-sala-3685, sala-zona-3713, pronta-3504, pronta-3524, zona-ufficio-3714, due-scene-3678, cena-prima-3715, design-system, test:logic, mappa-unica. Telefono vero non misurato.
