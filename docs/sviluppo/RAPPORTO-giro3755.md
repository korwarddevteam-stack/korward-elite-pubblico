# Giro 3755 · PO-3982 — Chiudendo il pullman la sala stampa preparata dietro non si ferma più

**Trovato** dal braccio rosso di ritiro-sala-3753: «viva1903.passo is not a function».

**Causa.** Chiudendosi, il pullman del ritiro svuota i testimoni nati mentre era vivo, per non tenere in memoria la sua scena (giri 3341 e 3605). Se in quel tempo si era montata la sala stampa, svuotava anche il suo: la platea perdeva il passo, ogni fotogramma dava errore e la sala si apriva ferma.

**Correzione** (src/16). Un testimone i cui pezzi stanno in un'altra scena, non ancora chiusa, non si tocca. Quelli del pullman si svuotano come prima.

**Guardiano** `npm run sala-dietro-3755`: pullman montato, sala montata dopo, pullman chiuso. Prima (rosso `__CPM_NO_G3755`) 253 errori in pochi secondi e orologio della sala fermo a 0; dopo nessun errore, l'orologio cammina e il pullman chiuso non tiene la sua fila.

**Verdi:** ritiro-sala-3753, pullman-doppio-3605 (il suo braccio rosso ora spegne anche il 3755, che da solo salva quel caso), sala-chiave-3742, apertura-stampa-3655, pronta-3504, design-system, test:logic, mappa-unica.
