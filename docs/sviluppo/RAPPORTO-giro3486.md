# Giro 3486 · PO-3713 — la finta da fermo si fa sul pallone e poi si parte subito

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «la preparazione dei gesti in generale».

**Difetto** (partite vere, semi 508 momento 7 e 503 momento 6, «Dribbling sul fondo e cross»): l'eroe faceva la finta girato verso il campo, col pallone di fianco (70-123 gradi); poi restava in piedi, si voltava da fermo e solo allora partiva.

**Causa**: nel tratto di finta da fermo nessuno decideva il verso del corpo (la rotazione segue solo lo spostamento). La clip finiva in posa neutra prima dello scatto e le gambe della corsa entravano in ritardo.

**Correzione** (src/12): `_p86` gira l'eroe sul pallone mentre l'avversario arriva e verso la corsa durante la finta; la finta da fermo dura quanto il suo tratto, con la seconda spinta che finisce nello scatto; alla partenza le gambe seguono subito il corpo (`_via86`). Strada, tempi e pallone non cambiano.

**Misura dopo** (prima → dopo): angolo fra corpo e pallone 123 e 70 → 1 e 0 gradi; attesa fra la seconda spinta e i passi 0,59 e 0,43 → 0,26 s; posizione dell'eroe a 1,5 s identica. Rivisto anche con la camera vera.

**Guardiano**: `npm run finta-pallone-3486`, rosso `__CPM_NO_G3486`.

**Verdi**: finta-pallone-3486, finta-passi-3485, finte-ferme-3375, doppio-piede-3349, dribbling-suo-3294, cross-corsa-3203, finta-resta-3298, ladro-scappa-3483, loco-directional, test:logic, mappa-unica.

**Instabile**: finta-reagisce-3420, 2 rossi su 4 giri: una volta gi30:0 e una volta gi120:2, velocita' del pallone 10 e 11 u/s contro il limite di 9. Ripetuto a parte: 14 filmati col giro acceso e 7 col giro spento, tutti fra 6,1 e 7,4 u/s; poi due giri interi verdi per parte. Causa della punta non trovata; col giro spento non e' mai comparsa, ma le prove sono poche per escludere un legame.

**Non girati**: gate completo, partita-vera.
