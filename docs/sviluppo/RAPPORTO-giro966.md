# Giro 966 — PO-1180 pezzo 2: portiere-688 e deviazione-628 sul banco fedele

Solo controlli (tests/visual). GAME_VERSION, src/ e docs/governo non toccati. Banco fedele = giro 960 (`banco960`), come tiri-367 nel giro 963.
Ritirata: `CPM_NO_G966=1` = banco di prima (solo misura). `misura-598.scene598` accetta `fedele` (opt-in).

## portiere-688 (corpi spenti nelle parti A/B, accesi nella C)
Sul banco fedele le soglie NON reggevano tali e quali, ritarate con misura:
- Il portiere parte dalla base dopo il ponte (y ~50,7) e finisce i suoi passi piu' tardi: gi86 50,7 → 55,4 e si ferma al giro 8 (banco di prima: giro 4, a 57,9). Il confronto «5° → 12° giro» cadeva dentro i passi (gi86 1,10). Ora sul fedele si confronta **10° → 18° giro**.
- Le y del testimone hanno un decimale: tolleranza fedele **0,15** (prima 0,05; gi62 53,2 → 53,3 e' un sotto-decimo che passa un confine).
- Il rosso su gi86 **non riproduce** sul fedele (55,4 con e senza tetto: l'eroe sta a y ~55, il portiere non ha dove andare). Braccio rosso spostato su **gi130** (eroe lontano dal centro, aggiunta come quinta scena): verde 44,3 → 44,3; rosso 37,7 → 34,0 (**3,8 u**, soglia ≥ 3; margine non largo: sul banco di prima era 7,6).
- Esiti: verde ✅ 7/7 (A 5 scene, B rivedi, C tiro 2/2 sotto il tetto) · rosso ✅ (A rosso 3,80).

## deviazione-628
- **verde** e **rosso** (misure di posizione) sul fedele, soglie invariate: verde 5 tocchi, piede-pallone mediana 0,24 u (max 0,26), angolo mediano 9°, arrivo 0,00; rosso 0 deviazioni, reazione al tiro mediana ~3 u (≥ 1,0).
- **verde675 / rosso675 restano sul banco di prima** (dichiarato nel file): sono bracci provocati dal gancio `__CPM_T1017`, non misure di posizione; sul fedele verde675 usciva «non giudicato» in due pagine (nessun piede alzato vicino).
- rosso675 ✅. verde675: una corsa «non giudicato» (due pagine senza tocco col piede alzato), una ✅ alla corsa dopo, e anche la prova sul main puro e' ✅ al primo colpo: e' il **flake gia' dichiarato** nell'intestazione (nessuna variazione dovuta a questo giro, il braccio gira identico a prima). Va guardato al treno.

## Non girato
Catena, gate, partita-vera (nessun file di gioco toccato). Una corsa per braccio, nessuna ripetizione di stabilita'.
Restano al banco fedele gli altri guardiani di posizione (PO-1180 pezzi successivi).
