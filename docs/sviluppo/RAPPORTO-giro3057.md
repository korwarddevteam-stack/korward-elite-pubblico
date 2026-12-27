# Giro 3057 · PO-3284 — i bambini dell'ingresso non nascono durante l'azione

Antonio 26/12 17:21: «spingi sulle ottimizzazioni».

**Difetto misurato** (processore x4, seme 77): in un fotogramma del primo highlight 390 ms di calcolo, 650 ms fra un fotogramma e l'altro. Il modello 3D del bimbo
arriva quando l'ingresso in campo e' gia' passato (saltato, o telefono lento) e i 22 bambini nascono tutti insieme, per nessuno: `libera1109` era gia' passato e restavano in memoria.

**Correzione** (src/12, `_replaceMascotsWithHyper`): se la partita e' gia' cominciata non nascono; se l'ingresso c'e' ancora nascono uno per volta (`_drena720a`), non in un compito solo. Rosso `__CPM_NO_G3057`, testimone `__CPM_W3057`.

**Dopo**: 0 bambini costruiti a partita cominciata (prima 22), 0 rimasti in scena (prima 22). All'ingresso vero 22 su 22, posa, maglie, calzettoni e altezza come prima (bimbo-1109, braccio verde).

**Controlli**: bimbi-saltati-3057 (verde e rosso; modello consegnato in ritardo dalla sonda), bimbo-1109 solo braccio verde, test:logic, mappa-unica, check-src.
Non girati: gate completo, partita-vera, career-critical; profilo del primo highlight non rifatto dopo la correzione (la costruzione non avviene piu').

**Anche**: memoria-2483 misurava la Home con l'intervista ancora aperta (la sua scena 3D risultava «viva»): ora la chiude prima. Con i tocchi veri, Home dopo 1/2 partite 149/186 MB, scene vive 0/0 (parte B).
