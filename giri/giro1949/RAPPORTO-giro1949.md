# Giro 1949 · PO-2176 — altri agganci di prova a ogni fotogramma nel gioco vero

Richiesta (coordinatore, 24/12 19:34): cercare altri casi come il 1999 (testimone fuori dal suo `if` che lancia
un'eccezione a ogni render), misurarne il costo, togliere quelli che pesano, lasciare un controllo leggero.
Il 1999 resta al thread della fluidità (giro 1957): non toccato.

## Come si è misurato
Partita VERA: pagina senza `?cpmtest=1` (il salvataggio si prepara sul banco, poi si riapre la pagina normale),
tocchi veri (Continua, Vivi la Settimana, Gioca, Ingresso, Salta ingresso), CPU x2, 10 s di gioco fluido e 2-3
highlight (6 s di scelta + 8 s dopo il tocco). Due strumenti:
- Debugger del browser in pausa su TUTTE le eccezioni, anche quelle prese da un `try`: conta per punto del codice;
- profilo CPU riga per riga (positionTicks) sulle righe del gioco che contengono `__CPM_`.

## Risultati (690 = main 7.999.690)
- Eccezioni intercettate: 395 in 3 highlight, **tutte** da `_disegna1525` (il 1999). Gioco fluido: 0. Nessun altro punto.
- Profilo, 2 highlight, 29 s: JS del gioco 7,7 s, di cui la riga del 1999 **5,4 s (70%)**. Tutte le altre righe con
  agganci `__CPM_` insieme ~170 ms in 29 s (~6 ms al secondo, 0,7-0,9% del JS). La più cara: `_batt166`
  (`__CPM_VOCI`) 24-31 ms in 30 s.
- Agganci `__CPM_*` che cambiano durante la partita vera: 30. Quasi tutti scrivono per evento (gol, contatto, scena);
  uno solo per fotogramma di highlight, il conto delle mani della camera `__CPM_CAM503` (src/12), che nel profilo non
  compare fra le prime righe: **non tolto** (peso non misurabile sopra il rumore, e lo usa `camera-hands`).
- Sul ramo del 1957 (01acd240, sopra 690): 0 eccezioni intercettate, righe `__CPM_` 0,9% del JS.

Conclusione: oggi il 1999 è l'unico caso. Nessun altro aggancio pesa, quindi nessuna modifica al gioco.

## Guardiano `npm run prova-vera-1949` (tests/visual/prova-vera-1949.mjs)
Partita vera come sopra, 2 highlight. Boccia se un punto del codice lancia più di 0,1 eccezioni intercettate per
fotogramma DISEGNATO in 3D (si contano i rAF con almeno una chiamata di disegno WebGL: il gioco fluido è 2D e
diluirebbe di 25 volte un errore che lancia a ogni render) o se le righe con `__CPM_` superano il 15% del JS.
Non giudicato (= rosso) se la pagina non è il gioco vero, la partita non parte o mancano highlight.

| braccio | base | esito |
|---|---|---|
| verde | 01acd240 (1957) | ✅ 0 eccezioni in 336 fotogrammi 3D, righe `__CPM_` 0,9% |
| verde | 86e8e1a4 (690) | ❌ 268 eccezioni in 271 fotogrammi 3D da `_disegna1525` |
| rosso gioco `CPM_ROSSO1949=1957` (`__CPM_NO_G1957`) | 01acd240 | preso: 0,99 eccezioni a fotogramma |
| rosso strumento (predefinito: script iniettato, eccezione + 1 ms su riga `__CPM_` a ogni rAF) | 01acd240 | preso: 16 a fotogramma, 62,8% |

Durata: ~4,5 min i due bracci. Riga MAPPA: src/12-13 + riga del proprio file.
⚠️ Va unito DOPO il giro 1957: sulla 690 il verde è rosso per il 1999. Con questo dentro, `disegno-1957` del thread
della fluidità si può togliere dalla MAPPA (lo dice anche quel thread).

Sonde (non committate): /mnt/project-files/misure/giro1949/ (`_e1949.mjs` con HL=, SEC=, PROF=; `righe.py`).
Non girati: gate, catena completa (nessun codice di gioco toccato).
