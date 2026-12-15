# Giro 965 · PO-1168 — la verifica del compito del mister (rifacimento del pezzo 2 del giro 881)

## Causa
Il giro 881 (pezzo 2 di PO-1007) è andato perso col vecchio repository: non c'è nel backup (`backup-repo/*.bundle` porta solo `main` e
`claude/project-thread-ke552r`) né in `giri/`. Su main c'era solo il pezzo 1 (giro 876): il compito si assegna nella settimana del big
match (`compito876`, src/16) e si legge nella pre-partita, ma a fine partita nessuno lo controllava e la fiducia non cambiava.

## Cosa cambia
- **src/16** (accanto a `compito876`): `esito965(player, result)` confronta il risultato con il campo `ver` del compito
  (gol · assist · gol+assist · voto). Vale solo per la gara di **campionato** della settimana del compito (stessa stagione e settimana,
  contesto `career`), una volta sola (`compito876.esito`). Rispettato **+4** di fiducia del mister, mancato **−1** (le misure del giro 881).
  Se non sei entrato in campo (voto 0 o 0 minuti) il compito «non si giudica» e la fiducia resta uguale. `testo965` scrive i testi.
- **src/18** `onMatchEnd`: applica l'esito (fiducia, `compito876.esito`, riga nel registro, voce 🎯 nel diario) e accoda un avviso
  («Compito del mister rispettato/mancato/non giudicato · …»). Il recupero dopo una chiusura dell'app (che ripassa `onMatchEnd`) non
  conta due volte. Hook solo collaudo `__CPM_CAREER.fine965` / `stato965`.
- Rosso: `window.__CPM_NO_G965` (nessuna verifica, nessun effetto).

## Cosa NON cambia
Assegnazione del compito, scena a bordo campo e riga della pre-partita (giro 876) invariate. Nessun bump del salvataggio (`esito` è un
campo facoltativo dentro `compito876`). Coppe, Europa e Nazionale non verificano il compito (è dato per la gara di campionato).
GAME_VERSION non toccata.

## Esiti dei controlli
- `npm run compito-965` (nuovo, riga MAPPA src/18): **VERDE** — compito «Voto almeno 6,5» assegnato da solo sul salvataggio S12;
  rispettato 60→64 (+4), diario +1, registro e avviso «rispettato», ripasso della stessa fine: +0; mancato −1 con avviso; panchina 0 con
  «non giudicato»; cinque regole (gol, assist, decisivo, solido, leader) giuste sulla funzione del gioco, in coppa nessuna verifica;
  **rosso `__CPM_NO_G965`: nessun esito, fiducia invariata, nessun avviso** (il guardiano distingue). Errori di pagina 0.
- `mappa-unica` verde · `test:logic` verde · `save-compat` verde · `career-critical` verde · `bordocampo-876` verde.
- Non girati qui (li gira il treno): gate 14/14, `partita-vera`, `replay`, catena completa.

## Aperto
- La fine partita giudicata dal guardiano è quella VERA (`onMatchEnd`) ma con risultato imposto: una partita giocata per 90' dal vivo
  col compito non è stata giocata sul banco. Non posso confermare a occhio come appare l'avviso dopo l'intervista post-partita
  (la coda degli avvisi aspetta la chiusura dell'intervista, giro 23).
- Una gara di campionato saltata con «Avanza» (auto-simulata senza `onMatchEnd`) lascia il compito senza esito: nessun effetto.
