# Giro 1252 (PO-1479) · il vestito della panchina si fa un pezzo per maglia

**Perché.** Dal giro 1251 la scena della partita si prepara sul pre-partita, mentre il giocatore legge e tocca «Gioca la partita». Il
profilo CPU di quella finestra (banco v2, processore x2, percorso vero) mette in testa la panchina: `_benchGen720` → `_b720` →
`_vesti573` ~1,0 s, con `_giaccaTex573` 0,43 s e `_trama573` 0,42 s. Per mister e vice il vestito era un compito unico (pezzo
«panchina» fino a 0,6-0,8 s), durante il quale un tocco aspetta.

**Cosa cambia (src/12, kitCG489).** `_vesti573g` = lo stesso corpo di `_vesti573` come generatore: cede (yield) dopo ogni maglia che
ha dovuto disegnare una trama nuova (la cache `_abitoTex573` è cresciuta). La panchina della partita lo percorre con `yield*` dentro
`_b720`, quindi `_drena720a` lo spezza. Le scene di src/16 chiamano ancora `_vesti573`, che ora è `_drena720(_vesti573g(...))`, cioè
tutto d'un fiato come prima. Testimone solo banco `__CPM_T1252.vesti` (impronta dei vestiti). Rosso `__CPM_NO_G1252`.

**Misure.** Guardiano `vesti-1252`, due pagine sul percorso vero: pezzo «panchina» più lungo 219 ms contro 619 ms del riferimento
(sonda: 328 contro 806). Vestiti di mister e vice identici nei due bracci (4 corpi, 5 trame ciascuno, abito573 + trame lette a
campione). Rosso: il pezzo non si accorcia e il guardiano cade.

**Catena.** vesti-1252 verde+rosso · abito-573 · tifosi-1029 · polsini-1105 · avvio-1251 · avvio-703 · test:logic · mappa-unica:
verdi. `infermiera-1049` è rosso (braccio C «pelle sul braccio 179 px > 3»), ma lo è già sulla base senza questo giro (171 px):
non nasce qui.

**Resta.** Il primo corpo della formazione resta un pezzo da 1,0-1,6 s alla prima partita (cache fredde). Il primo fotogramma a
schermo e la prova sul telefono si misurano con la card «📊 Misura» del giro 1250.
