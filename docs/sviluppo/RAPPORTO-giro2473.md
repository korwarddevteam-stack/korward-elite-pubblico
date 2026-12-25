# Giro 2473 (PO-2700): la premiazione e' una festa anche sugli spalti

- Difetto 1: alla consegna della coppa la tribuna dietro al palco restava seduta, senza differenza fra chi aveva vinto e chi aveva perso. La folla conosceva gol, occasioni e ingresso, non la premiazione.
- Difetto 2, trovato guardando una finale vera di carriera: nella tribuna delle panchine le due meta' erano scambiate (misurato: 1.861 ospiti accanto alla curva di casa, 1.803 di casa accanto a quella ospite). Si vedeva con lo stadio dritto (ingresso, primo tempo). A fine partita lo stadio e' girato e dietro alla coppa c'era gia' la tribuna giusta: li' cambia solo la festa.
- Correzione: mentre la coppa aspetta si applaude in piedi; dall'alzata la tifoseria dell'eroe esulta fino alla fine della scena, con bandiere, fumo e bandierone, gli altri si disperano; poi ci si calma come dopo un gol. Vale anche nelle feste senza coppa; nello scambio di maglia no. In src/11 la meta' ospite della tribuna delle panchine sta dal capo giusto (`wedgeDx`), solo nelle finali.
- Costo: nessun oggetto, triangolo o programma in piu'.
- Ritirata: `__CPM_NO_G2473`.
- Guardiano `npm run festa-spalti-2473`, finale vera di carriera, verde + rosso. Sonda `film-festa-2473.mjs` (`CPM_VERA=1` = finale vera).
