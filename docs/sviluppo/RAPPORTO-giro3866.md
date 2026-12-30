# Giro 3866 · PO-4093 — l'attesa «Si entra in campo» aspetta il campo di questa partita
Antonio 29/12: «spingi, deve essere veloce, stabile e di qualità il gioco».

**Difetto riprodotto** (robot a tocchi veri, interfaccia dei giocatori, grafica simulata del banco): dalla seconda partita, in trasferta col pullman in arrivo, chi tocca subito «Salta formazioni e
ingresso» vedeva l'attesa togliersi dopo 0,4 s; poi «Ci siamo quasi» e un fermo di 1,75 e 2,53 s all'apertura della prima azione (due giri).
**Causa**: `__CPM_HYPER_COMPILED74` («campo pronto») restava acceso dalla partita prima e si azzerava solo dentro il montaggio della scena, 0,6-0,8 s dopo il tocco. Di solito la scena è già montata
dietro il pre-partita; col pullman in arrivo no (giro 1251). La preparazione finiva fuori dall'attesa e su un bersaglio a parte invece che sullo schermo (giro 3058).
**Correzione** (src/15, `_nuova3866`): il segnale si azzera quando la partita sta per montare la sua scena. Rosso `__CPM_NO_G3866`.

| | prima | dopo |
|---|---|---|
| attesa «Si entra in campo» | 0,4 s (falsa), poi «Ci siamo quasi» | 7,3 e 7,8 s, coi passi veri |
| pezzi preparati sullo schermo sotto l'attesa | 0 | 15-16 |
| fermo all'apertura della prima azione, seconda partita (robot) | 1,75 · 2,53 s | 0,57 s |

L'attesa dichiarata è più lunga, ma prima quel lavoro si pagava a partita già aperta. Un solo giro del robot dopo la correzione; telefono vero non misurato.
**Guardiano**: attesa-vecchia-3866 (circa 40 s a braccio), nella riga di src/15.
**Resta**: pausa di 1-1,3 s aprendo la zona mista a fine partita (visto in tutte le partite del robot, non toccato).
