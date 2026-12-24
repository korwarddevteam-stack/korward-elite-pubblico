# Giro 1839 · PO-2066 — La partita finita libera la memoria

**Difetto.** `memoria-938` rosso: 527 MB alla seconda partita e 751 alla terza (tetto 400), con le scene vecchie intere ancora in memoria. Rosso già prima del giro 1838; il thread della velocità lo misura già sulla 7.999.672.

**Causa (fotografia della memoria, cammino fino alla scena vecchia).** I costruttori dei guardalinee e dei bambini stanno su `window` e non si toglievano a fine partita. La partita dopo chiamava per primo quello della partita vecchia: nascevano due guardalinee in più, nascosti sotto quelli nuovi, coi materiali vecchi. Dal giro 1790 quei materiali hanno uno shader proprio, e la luce dell'eroe (1705) lo avvolge con una funzione che conosce tutta la scena: così la scena vecchia restava viva. Il difetto dei costruttori è vecchio (giro 196); lo hanno reso pesante il 1705 e il mio 1790 insieme.

**Correzione.** Allo smontaggio della partita (src/12) i costruttori e le loro liste si tolgono da `window`. Rosso `__CPM_NO_G1839`.

**Prove.**
- `memoria-938` su due partite: 351 MB, una sola scena (prima 527, due scene). Su tre partite (`npm run memoria-938`): 365 MB, una scena, verde.
- **Nel gioco come lo apre un giocatore** (sonda nuova `vera-1839.mjs`: niente `?cpmtest=1`, nessun aggancio tolto, circa 30 s di campo a partita), memoria in campo alla 1ª, 2ª e 3ª partita: senza correzione 308 · 509 · 742 MB con 1 · 2 · 3 scene; con la correzione 297 · 303 · 357 MB con una scena sempre. Quindi il difetto era del gioco, non del banco.
- `guardalinee-1839` (nuovo, circa un minuto): verde; rosso con `__CPM_NO_G1839`.

**Non girati qui:** gate completo, partita-vera, sentinelle (li gira il treno).

**Resta.** Finita la partita l'ultima scena resta in memoria fino alla partita dopo (circa 200 MB, non cresce): giro successivo.
