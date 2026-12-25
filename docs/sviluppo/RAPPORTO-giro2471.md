# Giro 2471 (PO-2698): le squadre escono dal tunnel e la tribuna si alza

- Difetto: nell'ingresso in campo, dietro al tunnel, la tribuna restava seduta con le mani in grembo per tutti i 17 secondi (foto di giorno e nel derby di notte).
- Correzione: `buildFolla129` (src/11), `uG.z` = secondi dall'inizio dell'ingresso, scritto da src/12. Ci si alza a onda da meta' campo verso le curve; chi applaude davanti al petto (posa 8), chi sopra la testa (9), braccia al cielo, pugni. In piedi il 90% della tifoseria di casa e il 72% degli ospiti. Finito l'ingresso ci si risiede uno alla volta in 3 s. Le curve non cambiano: li' si e' gia' in piedi coi cartoncini.
- Costo: zero disegni e zero triangoli in piu' (52 / 113.226 corpi, 45 / 28.772 sagome, uguali prima e dopo); un numero per fotogramma.
- Ritirata: `__CPM_NO_G2471`.
- Guardiano `npm run ingresso-2471`, verde + rosso, corpi e sagome piu' un ingresso vero di carriera. Pixel cambiati: in piedi 36,5% (corpi) e 39,2% (sagome), onda a 1,25 s 11,5% e 13,1%, dopo 0%; col rosso tutto 0%.
- Sonda `film-ingresso-2471.mjs` (non giudica): l'ingresso come lo vede il giocatore, una foto ogni 1,5 s.
- Verdi: ingresso-2471, reazioni-2398, reazioni-1734, folla-499, mappa-unica, test:logic; budget-1631 pioggia verde; notte rosso al primo giro solo sul tempo JS di gi50 (84 ms contro 81,5), verde al secondo sullo stesso codice (50,1). Il braccio rosso di budget e il giorno non girati. Sentinelle e mappa intera al treno.
