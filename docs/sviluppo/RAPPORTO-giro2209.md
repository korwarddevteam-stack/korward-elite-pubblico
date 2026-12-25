# Giro 2209 · PO-2436 — le gambe partono col corpo (compagni e avversari)

Seguito del giro 2208 (Antonio 24/12: «I piedi e le gambe non devono muoversi all'impazzata senza senso negli highlights»).

## Misura (partite vere, film-1700, solo corpi con le ossa aggiornate a ogni fotogramma)
- Seme 1, primo highlight (gol): il compagno che corre a festeggiare passa da 0 a 12 u/s in 0,2 s, spinto dal modello a inerzia
  e dal corridoio della camera (scrittore che lo sposta di lato a 11 u/s). La stima della velocita' che guida le gambe (`_spS`,
  smussata a 6/s) restava indietro: a 9,5-10 u/s valeva 3,5-4,3 e la corsa pesava 0,38-0,75. Il corpo scivolava a gambe quasi ferme.
- Il giro 2029 aveva gia' sistemato lo stesso ritardo per il portiere (`_pr29`, salita a 16/s).

## Correzione (src/12, accanto a `_pr29`)
`_up2209`: per i giocatori di movimento (ne' eroe ne' portieri ne' arbitro) che accelerano sopra 1,5 u/s, stima della velocita' e
miscela corsa/riposo SALGONO a 16/s come per il portiere. La discesa resta quella di prima (a 6/s e 5/s). Costo: due confronti per corpo.
Rosso `window.__CPM_NO_G2209`.

## Numeri (stima/velocita' nei fotogrammi di partenza, semi 1 e 6)
| braccio | mediana | partenze |
|---|---|---|
| prima (rosso) | 0,60-0,61 | 15-17 |
| dopo | 0,92 | 12-15 |
Sul compagno del seme 1: a 7 u/s la corsa pesa 0,88 (prima 0,66), a 10 u/s 0,97 (prima 0,75).
Corsa sul posto (corpo sotto 0,4 u/s con la corsa accesa) invariata: 1/1 e 8/9 fotogrammi.

## Guardiani
- nuovo `npm run partenze-2209` (~3 min, quattro film in parallelo), verde due volte; rosso `__CPM_NO_G2209`.
- `gambe-2208` verde, `piedi-252` verde (0,163 / 0,300), `mappa-unica` verde.
- Gate completo non girato dal ramo (lo fa il treno).

## Resta
- Il corridoio della camera (`_via1806`/2082, thread regia) sposta i corpi di lato fino a 11 u/s: le gambe ora seguono, ma la spinta resta.
- Pressing in corsa: 6 fotogrammi su tre partite, non toccato.
- Corpi lontani o fuori quadro aggiornano le ossa a 1 fotogramma su 2-4 (scelta di costo, non toccata).
