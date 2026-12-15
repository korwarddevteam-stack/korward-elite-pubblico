# Giro 1017 (PO-1206) — Il ritorno da ex club

## Cosa c'era già (misurato leggendo il codice)
Il messaggio prima della partita esisteva già (`exClub` in MatchdayCard: «Il ritorno da ex · … Quella curva non ti ha dimenticato») e l'intervista del dopopartita conosceva l'ex club. Mancava tutto il resto: il pubblico in cronaca, la scelta di esultare e l'effetto sui tifosi.

## Cosa cambia
- `exAvv1017(player, opponent)` (src/15, funzione pura): riconosce l'ex club (per id o nome, da `player.history`), conta stagioni/presenze/gol e decide il lato del pubblico: fischi o applausi. Lo decide l'affetto accumulato con quella curva (`player.affettoEx[clubId]`), a zero un seme stabile (nome+club): stessa partita, stesso pubblico.
- Due schede nella telecronaca interattiva (INTX669): `ex_ritorno` (fra il 3' e il 40': fischi o applausi, tre risposte: saluto la curva / testa bassa / sguardo di sfida) e `ex_gol` (dopo un tuo gol all'ex: esulto con i compagni / non esulto e alzo una mano / chiedo scusa). Contro un ex passano davanti alle altre; le schede-gol generiche si fanno da parte solo in quel momento.
- La scelta muove `affetto` (−2…+2 per scelta, tetto ±4 a partita). Al fischio il risultato porta `exAffetto1017`; la carriera (src/18, `onMatchEnd`) aggiorna `player.affettoEx[clubId]` (−10…+10), la popolarità (±delta) e scrive una riga nel log.
- Nessun bump di SAVE: il campo `affettoEx` è additivo (assente = vuoto).
- Interruttore di ritirata: `window.__CPM_NO_G1017`.

## Cosa NON cambia
Punteggio e microsim (le schede non toccano mai il risultato), messaggio pre-partita e intervista esistenti, tutte le altre schede.

## Controlli
- `npm run ex-club-1017` (statico + funzione pura): verde 0 problemi; rosso `CPM_NO_G1017=1`: 4 problemi (cade F) → il guardiano guarda davvero. Riga nella MAPPA (src/15).
- `npm run mappa-unica` verde · `npm run test:logic` 51/51 · ricomposizione e check-src ok.
- `npm run save-compat`: 15 pass · 0 fail.
- NON girati qui: gate 14/14, catena completa, partita-vera. Le schede cambiano il flusso della partita: la catena completa va al treno (regola «motore/partita/carriera → completa»).

## Cosa resta aperto / non posso confermarlo
- Non ho visto le due schede in una partita vera col banner a schermo: la verifica è sul codice e sulla funzione pura, non sul rendering. Una foto del banner va fatta dal treno o a mano con un salvataggio che ha uno storico club.
- «Cronaca» = banner della telecronaca interattiva: i fischi/applausi compaiono una volta per partita (scheda), non a ogni tocco.
- Voce nuova per il treno: nessuna.
