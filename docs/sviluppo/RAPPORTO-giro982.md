# Giro 982 (PO-1188): la festa dopo i rigori nomina chi ha segnato l'ultimo

**Causa (dal rapporto 980, verificata nel codice):** `datiFesta882` ai rigori non cercava nessun marcatore (`d.rig` → nessun gol decisivo), quindi la scena usava un compagno senza nome e la voce di diario diceva «al gruppo».

**Cosa cambia:** `handleEnd` (src/15) ricava dalla serie giocata (`soState.seq`) l'ultimo tiro segnato dalla tua squadra (`{hero, name}`) e lo passa a `datiFesta882` (src/16). Se è l'eroe, il festeggiato sei tu («a te per l'ultimo rigore»); se è un compagno, la scena lo nomina (nome e numero dalla rosa, se c'è; altrimenti solo il nome) e la voce di diario dice «Gavettone a <nome> per l'ultimo rigore». Senza dato resta «al gruppo». Interruttore rosso `__CPM_NO_G982`.

**Cosa NON cambia:** vittorie normali, derby, campionato, Nazionale, rigori persi, la scena 3D, GAME_VERSION, docs/governo.

**Controlli:** `npm run festa-rigori-982` PASS (verde: compagno nominato con numero, eroe riconosciuto, nome fuori rosa nominato lo stesso, senza dato «al gruppo», statico sul collegamento in src/15; rosso: nessun nome). `festa-rigori-980`, `festa-882`, `mappa-unica` verdi. `build-src`/`check-src` ok. Riga nella MAPPA (src/16-). Non girati: gate completo, catena completa, partita-vera.

**Aperto:** nessuna foto: la scena è la stessa di prima, cambia solo il nome. Non provato su una serie di rigori vera giocata a mano (il guardiano prova le funzioni e il collegamento nel codice). Un compagno la cui serie usa un nome della rosa generata (`generateTeamRoster`) diverso da `homeRoster` verrebbe nominato ma senza numero di maglia: non posso confermare quanto spesso accada.
