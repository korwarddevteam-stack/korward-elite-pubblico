# Giro 3319 · PO-3546 — I calzettoni si dipingono una volta sola

Antonio, 28/12: «il caricamento è molto lento, a volte diversi secondi… le prestazioni del gioco devono essere davvero importanti».
Parte che mi tocca: il velo «Si entra in campo» e l'ingresso in campo.

## Cosa ho misurato

Profilo del velo sul percorso vero (salvataggio, Continua, Gioca vs, Gioca la partita, Ingresso in campo toccato subito), gioco
**riaperto** (seconda apertura con la memoria del telefono già piena), sonda `gioca3319.mjs RIAPRE=1`.

- CPU 4x, velo 23,7 s. Le divise costano 2,0 s, e la metà sono i calzettoni del club (`_socksTex061`, src/12): pixel per pixel, a
  **ogni partita**, perché la loro cache viveva quanto la partita.
- I 7 s di `readPixels` del banco a CPU 4x **non** sono compilazione: in quella prova i programmi passano da 64 a 65, sono già tutti
  pronti. Sono il disegno dei 58 rappresentanti sulla scheda grafica simulata (ombre comprese). Su un telefono vero quella voce non c'è.
- CPU 8x, profilo completo (velo 45 s, filo principale sempre occupato, inattivo 0,3 s): formazione 7,2 s (di cui gesti costruiti 4,9 s),
  panchina 5,5 s, divise 2,9 s, compilazione 2,4 s, volti ~3 s, attesa della scheda simulata 8,4 s.

## Cosa cambia

Come le giacche del giro 3034: la trama finita dei calzettoni si conserva compressa senza perdita (PNG) in memoria e sul telefono, in un
archivio suo (`cpm-calze3319`: al massimo 24 trame e 2 MB, così non toglie posto alle giacche). La partita dopo, anche a gioco riaperto,
la rilegge fuori dal filo principale (`createImageBitmap`) mentre il velo copre la scena. Chiave: versione del gioco, colori, impronta
8x8 del disegno di partenza, impronta bit per bit della gamba, interruttori accesi. Sul banco (`?cpmtest=1`) è spento come il 3034 e si
accende con `__CPM_DISCO3034`.

- Rosso: `__CPM_NO_G3319`.
- Testimone: `__CPM_W3319` {dipinte, riprese, scritte, ms di pittura; con `imp=[]` anche l'impronta di ogni trama}.
- Fuori ambito: maglie col numero e col nome (una trama per giocatore), pantaloncini, panchina.

## Misure

| | prima | dopo |
|---|---|---|
| pittura dei calzettoni a partita, CPU 4x (guardiano) | 1,06-1,42 s (12 trame) | 0 ms (12 riprese, identiche bit per bit) |
| pittura dei calzettoni a gioco riaperto, CPU 8x, 4 corse per braccio | 1,68 · 2,04 · 2,47 · 2,15 s | 0,52 · 0,54 · 0,50 · 0,52 s (11 riprese, 1 dipinta) |
| velo, gioco riaperto, CPU 8x, 4 corse per braccio (BAAB ABBA) | 36,8 · 38,7 · 41,1 · 44,5 (mediana 39,9) | 42,6 · 39,3 · 36,0 · 46,5 (mediana 41,0) |

Il velo sul banco **non separa**: il risparmio (1,2-2,0 s di filo principale a CPU 8x) sta sotto il rumore del banco (36-47 s). La
prima serie di 8 corse (39,1 contro 38,6 s) non vale: la sonda riapriva il gioco prima che le trame fossero sul disco; la seconda
aspetta la scrittura. Sul telefono: non confermato.

## Guardiano

`npm run calze-3319` (riga `src/12-|src/13-`): percorso vero a CPU 4x, prima partita fino all'ingresso, poi il gioco si riapre con la
stessa memoria e si rientra in campo. Verde: alla riapertura tutte le trame riprese, nessuna ridipinta, ognuna con la stessa impronta
di quella dipinta (12/12). Rosso (`CPM_ROSSO=1` → `__CPM_NO_G3319`): alla riapertura 0 riprese e 1,4 s di pittura, il guardiano fallisce.

## Catena

`node ci-runner.mjs giro calze-3319` su 7.999.786 (sopra 3281 e 3318): **18/18 verdi** (calze-3319, mappa-unica, test:logic,
save-compat, replay, migrazione-194, design-system, tema-unico, griglia-mobile, render-3d-023, tunnel-285, home-298, web-237,
career-critical, battito-264, partita-vera, gk-dive-sync, schermate-97).

## Voce nuova

Prossimo pezzo dallo stesso profilo: i gesti costruiti dai fotogrammi chiave si ricalcolano a ogni apertura del gioco (4,9 s a CPU 8x
alla prima partita, 2,7 s nella sola `_sterzata570`). Giro 3320.
