# Giro 3869 · PO-4096: un file senza risposta non ferma più la partita
Antonio 29/12: «spingi, deve essere veloce, stabile e di qualità il gioco».

**Difetto riprodotto** (robot a tocchi veri, salvataggio Salerno): se alla prima apertura la rete lascia senza risposta un modello (la richiesta parte e non arriva né un dato né un errore), la partita
resta su «Si va in campo» all'80%. Nel giro del robot è successo per tutte le aperture della seduta, circa 3 minuti di fila.
**Causa**: la richiesta non finisce mai, quindi la promessa di `loadGLB` resta in cache in attesa; ogni nuova apertura aspetta la stessa. Un file perso con un errore invece si richiedeva già (7.8.1):
provato con una richiesta su quattro interrotta (79 e 86 interruzioni in due giri), la partita si apriva.
**Correzione** (src/11 `_byte3869`, `_carica1552`; src/16 `_json3869`, `_img470`): chi tace per 6 secondi si abbandona e si richiede, fino a due volte. Ogni pezzo arrivato azzera il conto; finché arrivano altri
file si aspetta fino a 25 s. Il conto non gira con l'app in secondo piano. Rosso `__CPM_NO_G3869`.

| | senza | con |
|---|---|---|
| partita dal tocco, tre file muti | non si apre in 60 s | 9,3 s |
| intervista a freddo, file muto (robot) | 14,6 s | 4,0 s |
| file che arriva a pezzetti in 12 s | — | una sola richiesta |

**Limiti**: il telefono di Antonio non c'entra per forza con questo caso, non ci sono prove che gli sia successo. Le trame dei capelli caricate come immagini non passano da qui.
Misure sul banco. **Guardiano**: rete-muta-3869, verde e rosso insieme, righe di src/11 e src/16.
