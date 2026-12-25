# Giro 2167 · PO-2394 — I gesti dei 23 corpi non fermano più il pre-partita

## Misura (gioco vero, modelli 3D accesi, main 7.999.699)
Con 8 s di lettura del pre-partita (sonda `p2166.mjs` del giro 2166 con LEGGI=8000, CPU x2) la scena nascosta del giro 1251
fa tre compiti lunghi mentre leggi: montaggio dello stadio 1,9-2,2 s, corpi e gesti dei 23 (`_buildAvatars907`) 1,1-1,4 s,
primo corpo della formazione 0,8-1,2 s. Profilo del secondo compito: `_mkGestures` vale l'84% di `_buildAvatars907`, e la
parte grossa è l'eroe (la sua mappa ha più gesti). Se tocchi subito, lo stesso compito ferma l'animazione del velo per 1,5 s.

## Correzione (src/12, `_job2167` dentro `_buildAvatars907`)
Nel montaggio i gesti dell'eroe, dei 22 e dei due portieri non si preparano più nello stesso compito dei corpi. Si mettono in
coda e li prepara `_mkGesturesG1550` (generatore dal giro 1550) a pezzi con `_drena720a`, partendo con un timer dopo il compito.
Restano uguali i corpi, le mappe e l'ordine; fino al loro turno i corpi hanno una mappa di gesti vuota, come chi non ha quel
gesto. Lo scambio a caldo del corpo (`_srcScene`) resta tutto in un colpo come prima.
⚠️ La prima stesura aveva un difetto, e l'ha preso il guardiano: il pacco delle clip Mixamo (`_mxAnims23`) arriva dopo, in
modo asincrono, e i corpi preparati più tardi ricevevano gesti in più (celebrate, fallen, lift, standUp, trip, `_idleDif`), in
2 pagine su 3. Ora ogni corpo in coda porta con sé il pacco di quando è stato chiesto (`_mkGesturesG1550(av,map,_mxA2167)`).
Rosso `__CPM_NO_G2167` (tutto in un colpo, come prima).

## Esito
Guardiano `npm run gesti-2167`: per ogni pagina misura la parte in un colpo di `_buildAvatars907` (testimone `__CPM_T2167`) e
l'impronta dei gesti dei 23 corpi (nomi, durate e tracce delle clip). CPU x4, 3 pagine per braccio:
| braccio | in un colpo | impronta |
|---|---|---|
| verde | 515-722 ms | 644b34c3 ×3 |
| rosso | 2028-3248 ms | 644b34c3 ×3 |
Pre-partita col gioco vero (CPU x2, 8 s di lettura): il compito di corpi e gesti scende da 1137 a 767 ms.
Restano il montaggio dello stadio (1,9 s) e il primo corpo della formazione: voci a parte.
Gesti uguali, quindi disegno e movimenti invariati. Sul telefono il guadagno non è confermato.

Catena: `node ci-runner.mjs giro gesti-2167` (guardiano + sentinelle), esito sotto.
Esito: 17/18 verdi (gesti-2167 verde 123 s, sentinelle verdi). Rosso solo `schermate-97` (D17 «strisce» sul tasto «☕ Sostieni il
progetto»), che è rosso uguale anche su main 7.999.699 senza questo giro (rifatto su /tmp/wtp-699): non è nostro, segnalato.
Prima corsa del giro interrotta a metà da una ricostruzione dell'HTML: non vale, rifatta da capo.
