# Giro 980 (PO-1095): festa nello spogliatoio anche per la coppa vinta ai rigori

Decisione di Antonio 15/12 12:18: «Sì, festa anche ai rigori».

**Causa (misurata sul codice):** `contaFesta882` (src/16) pretendeva `io>lo`; ai rigori il punteggio è pari, quindi tornava `null`. `LiveMatch.handleEnd` (src/15) non passava l'esito della serie.

**Cosa cambia:** `handleEnd` passa `rigori: _drawShootout && _shootoutWon`; `contaFesta882` accetta il pari solo con rigori vinti in Coppa o coppa europea a eliminazione (`rig:true`). Etichetta «Coppa · ai rigori», nessun marcatore (la scena usa un compagno senza nome, come già per un nome non riconosciuto), voce di diario dedicata. Interruttore rosso `__CPM_NO_G980`.

**Cosa NON cambia:** vittorie normali, derby, campionato, Nazionale, rigori persi, partite simulate, la scena 3D, GAME_VERSION, docs/governo.

**Controlli:** `npm run festa-rigori-980` PASS (verde: coppa e coppa europea ai rigori aprono, pari senza rigori/campionato/Nazionale no, vittoria normale invariata; rosso: tutto spento). `festa-882` PASS (partita vera non girata). `mappa-unica` verde. `build-src`/`check-src` ok. Non girati: gate completo, catena `completa`, partita-vera.

**Aperto:** nessuna foto nuova (la scena è identica a quella esistente). La prova su una serie di rigori vera, giocata a mano, non è stata fatta: il guardiano prova le funzioni e il collegamento nel codice, non il clic su «Torna» dopo una serie reale. Voce nuova: «Rigore decisivo: nominare chi ha segnato l'ultimo rigore della serie nella festa».
