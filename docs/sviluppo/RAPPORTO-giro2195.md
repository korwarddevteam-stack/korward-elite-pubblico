# Giro 2195 · PO-2422 — l'elenco dei materiali si rifà solo quando la scena cambia

**Causa misurata.** Il controllo delle texture (ogni 250 ms, src/12) usa l'elenco degli oggetti con materiale del giro 1338.
L'elenco si rifaceva quando la scena cambia forma (versione contata su add/remove/clear di three) e in più, «per prudenza», ogni
8 giri: una visita completa dei ~13.500 nodi, 18-25 ms in un colpo solo a CPU x4 (banco), cioè un fotogramma perso ogni 2 s negli
highlight.

**Prova che la prudenza non serve.** Partita intera di 90' coi corpi accesi (match-full, banco): 98 rifacimenti a versione
invariata, 0 elenchi diversi da quello tenuto. Nel codice nessuno scrive `children` o `parent` a mano (grep su src/).

**Correzione.** `_conMateriale1338` rifà l'elenco solo a versione cambiata. Rosso `__CPM_NO_G2195` (= prudenza di prima).
Sotto il banco l'elenco è esposto in `__CPM_C2195` per il guardiano.

**Misure (banco, senza GPU: indicative).** Cinque highlight forzati di fila (14, 50, 79, 133, 161), 176 giri del controllo:
rifacimenti 25 → 5 (0,142 → 0,028 per giro; i 5 restanti sono cambi veri della scena). Elenco uguale alla visita completa in 98
prove su 98.

**Guardiano.** `npm run elenco-2195` (A: nessun elenco diverso rimasto in uso per due giri; B: rifacimenti sotto 1/20 per giro.
Rosso `CPM_ROSSO2195=1`: B deve cadere). Verde e rosso come atteso. `trame-1338` e `texture-2193` verdi.

**Voce nuova (trovata qui).** `prova-vera-1949` gira coi corpi SPENTI: `lib/banco-g0.mjs` mette `window.__CPM_GLB = false`.
Le sue misure del gioco vero non vedono nulla di ciò che vive nel caricamento dei corpi (controllo texture, prova dei programmi,
corpi CGTrader). Acceso a mano, la sonda non arriva a far partire la partita: va riparata da chi la tiene.
