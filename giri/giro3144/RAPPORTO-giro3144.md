# Giro 3144 · PO-3371 — tele grandi non disegnate fuori dalla scheda grafica

Voce (coordinatore 27/12 11:23, opzione A): ridurre la memoria della scheda grafica senza abbassare la definizione
(Antonio 27/12 10:49: «tendi sempre alla nitidezza!»). Prima la misura, poi la correzione solo se: nessuna trama nera,
vuota o sfocata al rientro, nessuno scatto in più, immagini identiche. Bandiera per spegnerla.

## 1. Misura (giro 3143 + questo giro)

- Highlights sul banco (telefono 412x915, corpi accesi, notte): ~153-158 MB di trame sulla scheda, ~280 trame.
- Non legate in 10 s: ~85 MB, di cui **31 tele 512x512 = 41 MB**.
- Correzione della mia ipotesi: **non sono volti**. Le tele dei volti (TESTE470.rit) sul banco sono 1-2. Le 31 tele sono maglie,
  gambe e calzettoni (`HyperLegLeft/Right`, `Material.001`) dei corpi nascosti (panchina, fuori rosa, livelli di dettaglio spenti)
  e copie in cache che non sono più in nessuna scena (solo 20 tele 512 uniche sono raggiungibili dalle scene, 8 visibili).

## 2. Correzione

`_sfratta3144(renderer, gioco)` in src/12, chiamata ogni secondo dal giro trame 16/219 (setInterval 250 ms):

- avvolge `renderer.properties.get` (three la chiama a ogni legame di trama) e segna l'ultimo uso delle trame su tela
  `HTMLCanvasElement` di almeno 512x512 (mai ImageBitmap, trame di dati, cubi, video, profondità);
- una tela non legata da **20 s** si toglie dalla scheda con `dispose()`: la tela resta in `t.image`, identica, e three la ricarica
  da sola al primo disegno, coi suoi mipmap;
- **solo a partita iniziata** (`matchPhase` playing o hl_*): in formazioni e ingresso la preparazione 720 non si disfa;
- elenco in WeakRef, proprietà non enumerabili (`_u3144`, `_fuori3144`): niente in userData, niente che tenga vivo un oggetto.
- Rosso: `window.__CPM_NO_G3144`. Testimone `window.__CPM_V3144` {tolti, ricaricati, mb, maxF}.
- Solo banco: `__CPM_IDLE3144` (limite d'ozio), `__CPM_VER3144` (verifica pixel), `__CPM_VER3144F` (seconda lettura forzata).

## 3. Controlli richiesti

| Controllo | Esito |
|---|---|
| Immagini identiche | ogni trama disegnata in un bersaglio 512x512 prima di toglierla e dopo il ritorno: **31/31 e 32/32 identiche bit per bit** (due corse). Le 3 «diverse» della prima prova erano la misura: le pubblicità 2048x128 scorrono (offset), ora la lettura si fa a trasformazione ferma |
| Nessuna trama nera o vuota | 0 nere su 31 e 32 |
| Nessuno scatto in più | partita a processore x4, 90 s, limite 20 s: ricaricate 6, **mai più di 1 nello stesso fotogramma**; fotogrammi mediana 116,6 vs 116,7 ms, p90 133,3 vs 133,4, max 450 vs 450 (acceso vs spento) |
| Memoria | stessa partita: trame sulla scheda **157,7 → 125,7 MB (−32 MB, −20%)**; con limite 8 s 154,6 → 121,2 MB |

Non confermato sul telefono: la scheda del banco è simulata (SwiftShader); il costo di una ricarica 512x512 sul banco è ~1 ms.

## 4. Guardiano

`npm run trame-3144` (tests/visual/trame-3144.mjs, riga src/12-13 della MAPPA): highlights forzati 40 s con limite 8 s e verifica pixel.
Verde: ≥10 trame tolte e ≥15 MB, ≥10 confrontate, 0 diverse, 0 nere, ≤3 ricaricate per fotogramma, nessun errore di pagina.
Misurato: verde 34 tolte · 54,4 MB · 32 identiche · 0 nere · maxF 2; rosso (`CPM_ROSSO3144=1` → `__CPM_NO_G3144`) esce rosso come atteso.

## 5. Catena

`node ci-runner.mjs giro trame-3144` su 7.999.768: **18/18 verdi**.

Sonda: /mnt/project-files/misure/giro3143/_f3143.mjs (R44, IDLE, VER) + gpumem-hook.js (__GMwho3: tele 512 per corpo e visibilità).
