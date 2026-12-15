# Giro 978 · PO-1186 · classifica-259 rosso su main

**Esito:** residuo vero di codice, non controllo da aggiornare.

- **Causa:** `src/15-live-match.jsx` riga 2125 (testo «In classifica: … N° con X punti» del prepartita) ordinava la classifica per punti e differenza reti, senza gol fatti e senza la funzione unica `ordinaClassifica259` (src/09). A pari punti e pari differenza reti poteva dare una posizione diversa dalle altre schermate. Introdotto prima del giro 977 (che non ha toccato il file).
- **Correzione:** stessa riga, ora `ordinaClassifica259(S,(x,y)=>pts||gd||gf)` (il comparatore vale solo per il braccio rosso `__CPM_NO_G259`). Il controllo non è stato toccato.
- **Misura:** statico sul sorgente di prima: residuo `15:2125`; dopo: nessuno. `npm run classifica-259` completo: ✅ verde 3°/3°/3°/3° (statico pulito, intervista 0 decisioni diverse), rosso `__CPM_NO_G259` posizioni diverse (3,3,3,4). `build-src` + `check-src` IDENTICO.
- **Non girato:** gate completo, catena, partita-vera (cambia solo il testo di una riga di prepartita). GAME_VERSION non toccata (la fa il rilascio).
