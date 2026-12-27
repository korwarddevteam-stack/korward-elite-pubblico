# Giro 3092 · PO-3319 — quanto pesa una testa nella cache dei volti (solo misura)

Richiesta (coordinatore, 26/12 23:48): capire se una testa in cache può pesare meno senza differenze visibili e senza
attese più lunghe. Se si vede una differenza, ci si ferma. La cache resta a 48 teste (28 esclusa da Antonio il 13/12).
Nessun codice di gioco toccato.

## Dove
Copia del ramo `claude/project-thread-soxrmh` (5c4dd03f, contiene il giro 3083 a6d9eb73 «volti senza appunti di
cottura»), banco con corpi accesi, tre provini di fila coll'autoplay, poi 8 s di attesa perché la coda dei volti
finisca. Sonda scratch `misure/giro3092/_t3092.mjs` nella cartella del progetto (non nel repo).
Misura del peso: dopo GC forzato si toglie un campo da tutte le 48 teste e si rimisura `usedJSHeapSize`.

## Cosa tiene ogni testa (`TESTE470.rit[k]`, 48 teste)
| campo | forma | in tutto (48) | dove sta |
|---|---|---|---|
| `tex` | tela 512x512 RGBA (`_cuoci470g`) | ~50 MB di pixel | **fuori dall'heap JS** (togliere `tex.image` libera 0,1 MB di heap) |
| `cotta.cov8` | Uint8Array 512x512 (copertura dei capelli) | 12,6 MB | heap |
| `cotta.den8` | Uint8Array 512x512 (spessore) | 12,6 MB | heap, **solo se la testa non è stata scritta sul disco** |
| `mk496` | DataTexture sulla copertura; per alcune teste una copia propria (`_orlo2111`) | 3,1-3,7 MB di copie | heap |
| `lim`, `cima`, `mod` | piccoli | 0,4 MB | heap |
| `lo2764` | lettura 128x128 | vuoto in queste partite | — |

## Due misure: disco dei volti spento e acceso
- **Disco spento** (default sotto `?cpmtest=1`, come `memoria-938`): togliere `cotta` libera **25,8 MB**, `mk496` 3,4 MB.
- **Disco acceso** (`__CPM_DISCO502=1`, come sul telefono): togliere `cotta` libera **13,2 MB**, `mk496` 3,7 MB / 3,1 MB.
  Il 3083 toglie lo spessore (`den8`) solo dopo che la testa è sul disco (`_sgombra3083` dentro `_salva502`), quindi
  **sul banco senza disco il guadagno del 3083 non si vede**: `memoria-938` lo misura come se non ci fosse (12,6 MB
  in più del telefono, non confermato sul telefono).

Sul telefono, quindi, una testa pesa nell'heap ~0,26 MB (copertura), più ~0,26 MB per le teste con l'orlo in copia.
La stima «1,6 MB a testa» del giro della tenuta (754) era la crescita totale fra 1ª e 3ª partita divisa per le teste:
nell'heap le teste ne spiegano 13-17 MB, non 70.

## Copertura a metà risoluzione: si vedrebbe
Copertura portata a 256x256 (media 2x2) e riportata a 512 (bilineare), confrontata con l'originale sulle 48 teste:
mediana 2,8% dei pixel cambia di più di 4 livelli, **1,6% di più di 16**, differenza massima **183 su 255** (testa 820:
2,1% sopra 16). La copertura è quasi tutta netta (bordo morbido 1,8% dei pixel), quindi sul bordo dei capelli
il valore cambia quasi del tutto: l'attaccatura si sposterebbe. **Ci si ferma qui**, come chiesto: nessuna riduzione.

## Cosa resta, per il thread dei volti (non fatto qui)
1. **La tela del volto 512x512** (~1 MB di pixel a testa, ~50 MB con 48 teste) sta fuori dall'heap, ma è memoria vera
   del telefono. Si tiene per ricaricare la trama quando la scheda grafica perde la memoria (giri 520/590/1035). Sul
   telefono la testa è già sul disco come PNG: ricaricarla da lì al posto di tenerla in tela non cambierebbe
   l'immagine, ma allungherebbe il ripristino dopo una perdita del contesto. Va misurato prima, e lo decide il thread dei volti.
2. **La copia dell'orlo** (`_orlo2111`, 3,1-3,7 MB): si potrebbe rifare dalla copertura al bisogno. Guadagno piccolo.
3. `memoria-938` gira col disco spento: per confrontarlo col telefono andrebbe acceso `__CPM_DISCO502=1`
   (decisione del coordinatore, insieme al tetto).

Tele 4x64: non nate da `document.createElement` durante la partita (nessuna nell'elenco con la pila di chiamate);
crescono di poco a ogni partita (13 → 47 → 52 → 66 in 4 partite di carriera), ~1 KB l'una: trascurabili.
