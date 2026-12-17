# PO-1230 · Memoria su 6 partite di fila (sola misura, il gioco non è toccato)

Corsa su GitHub Actions: workflow `misura-memoria-1230.yml`, run 49909408856 (ubuntu-latest, Chromium headless con GL software, quindi i numeri valgono come confronto fra punti, non come prestazione di un telefono).

## Risultato in breve
- **Punto pulito dopo 2 partite giocate: tele 35,8 Mpx, heap 328 MB** (guardiano memoria-938, verde, budget 400). È lo stesso valore del giro 1034 (36,1 Mpx): **ripetibile**.
- **Non posso confermare se tele e teste smettono di crescere dopo la 3ª partita**: la sonda non arriva alla 4ª partita pulita (vedi sotto). L'unico punto pulito disponibile è quello dopo 2 partite.
- Le teste in cache (`rit`) dopo 2 partite sono 47, con 47 cotte e 0 trattenute (nessuna perdita visibile in quel punto).

## I numeri (stessa corsa ripetuta su 5 macchine, valori identici entro ±1 %)
| punto | tele (Mpx) | heap dopo GC (MB) | scene (Skin) | teste cotte |
|---|---|---|---|---|
| avvio partita 1 (agganci di collaudo ON) | 24,2 | 232 | 869 | 2 |
| fine partita 1 | 27,7 | 271 | 869 | 26 |
| avvio partita 2 (agganci ON) | 51,3 | 468-484 | 1846 | 30 |
| avvio partita 3 (agganci ON) | 74,7 | 661-682 | 2823 | 43-45 |
| **avvio partita 3, agganci tolti (pulito)** | **35,8** | **328** | **883** | **47** |
Con gli agganci di collaudo il gioco tiene una scena in più per partita (Skin 869 → 1846 → 2823): è l'effetto dello strumento, non del gioco. La crescita 24,2 → 51,3 → 74,7 Mpx NON va letta come una perdita del gioco; il confronto valido è 24,2 (partita 1) contro 35,8 (dopo 2 partite pulite), come già nel giro 1034.

## Perché non ci sono le partite 4-6 pulite
`memoria-275.mjs` toglie gli agganci solo all'avvio dell'ultima partita (che poi non gioca). Le cinque corse N = 3…7 avrebbero dato un punto pulito ciascuna dopo 2…6 partite, ma:
- N=3: ok (il punto sopra).
- N=4: il guardiano è rosso per la **sonda**: all'avvio della 4ª partita la scena non c'è (scene 0, heap 114 MB, tele 13,7 Mpx), cioè non si è nella partita.
- N=5, 6, 7: la sonda si ferma con `window.__CPM_AUTOPLAY is not a function` all'avvio della 4ª partita (`memoria-275.mjs`, riga 63).
Causa non verificata: sembra che dopo la 3ª partita il percorso di avvio della sonda non porti più in una partita giocabile (il ciclo dei 14 tentativi di click non trova il tasto giusto). Non posso dire se è un limite della sonda o del gioco in quel punto della carriera.
La sonda del giro 1034 su 6 partite (job `sonda6`) era ancora in corso all'ultimo controllo; se produce numeri li aggiungo sotto.

## Cosa serve per rispondere davvero (proposta, da decidere)
Un giro Sonnet: far arrivare `memoria-275.mjs` fino alla 6ª partita (capire perché dopo la 3ª non si riparte), e togliere gli agganci a ogni avvio invece che solo all'ultimo, così ogni partita ha il suo punto pulito. Poi rilanciare questo stesso workflow.

## Cosa non è stato fatto
Nessuna modifica al gioco. Nessun dato su telefoni veri: il rallentamento CPU/GL software di Actions non è un dispositivo.

## Aggiunta: sonda del giro 1034 su 6 partite (fotogrammi, CPU rallentata 4×)
Il lavoro `sonda6` è finito, ma ha giocato **solo 3 partite** (stesso limite: i provini sono tre). Fluidità in gioco fluido (`playing`), tempo per fotogramma con CPU rallentata 4× e grafica software di Actions (valori assoluti non confrontabili con un telefono):
| partita | durata | fotogrammi | p50 ms | p90 ms | long task (n / ms) |
|---|---|---|---|---|---|
| 1 | 419 s | 879 | 183 | 233 | 111 / 15817 |
| 2 | 613 s | 1080 | 183 | 217 | 89 / 14526 |
| 3 | 723 s | 1075 | 167 | 217 | 60 / 7278 |
Nelle prime 3 partite il tempo per fotogramma **non peggiora** (p50 183 → 183 → 167 ms) e i long task calano. Non dice nulla sulla 4ª-6ª.

## Diagnosi del blocco alla 4ª partita (PO-1235)
Misurato in locale: dopo la 3ª partita lo schermo mostra «PROVINO 3 DI 3 · COMPLETATO … VEDI LE OFFERTE DEI CLUB →». **Non è il gioco**: i provini iniziali sono tre, poi il gioco passa alle offerte. La sonda non entrava in una partita perché non ce n'era una montata (`__CPM_AUTOPLAY` non definito).

## PO-1235 (giro 1038), stato parziale

Sonda in modalita carriera (CPM_CARRIERA1235=1) su Actions, corsa 49929109113. Quattro partite giocate senza blocchi: il gioco non si ferma alla 4a. Con agganci accesi heap dopo GC all avvio 284/486/866/1241 MB e tele 33,9/53,4/96,4/142,7 Mpx (effetto strumento). Il punto pulito a agganci tolti risulta con scena 0 (heap 122 MB): misura non valida, da correggere togliendo gli agganci a partita montata. Corse N=5,6,7 ancora in corso.

### PO-1235: punto pulito valido dopo 3 partite di carriera (run 49952870913, N=4)

Causa del vuoto precedente: al 4o avvio la pagina era sulla scheda prepartita (canvas 0), difetto della sonda. Corretto: il punto pulito si misura solo con fase playing e almeno una tela.

Punto pulito (agganci __CPM tolti a partita montata, Scene 1): heap dopo GC 301 MB, tele 41,8 Mpx, Object3D 13571, Skin 883, Mixer 109, Renderer 2. Prima partita (agganci accesi): heap 284 MB, tele 33,5 Mpx, Object3D 13665, Skin 869, Mixer 109. Quindi dopo 3 partite giocate: +17 MB di heap, +8,3 Mpx di tele, oggetti 3D e scheletri invariati. Con agganci accesi i numeri crescono a ogni partita (heap 284/669/1041/1636 MB): effetto dello strumento. Non confermabile ancora oltre la 4a partita: lanciate N=5,6,7.

### PO-1235 (giro 1038): risultato sulle 6 partite di carriera (run 49969062512 e 49952870913)

Punto pulito = agganci `__CPM*` tolti a partita montata (fase playing, scena 1), heap dopo GC. Salvataggio da professionista, partite di carriera giocate dall'autoplay.

| Partite giocate prima del punto | Heap dopo GC | Tele | Object3D | Skin | Mixer |
|---|---|---|---|---|---|
| 0 (prima partita, agganci accesi) | 284 MB | 33,5 Mpx | 13665 | 869 | 109 |
| 3 | 301 MB | 41,8 Mpx | 13571 | 883 | 109 |
| 4 | 311 MB | 42,6 Mpx | 13833 | 883 | 109 |
| 5 | 308 MB | 43,5 Mpx | 13814 | 883 | 109 |
| 6 | 319 MB | 43,9 Mpx | 13925 | 883 | 109 |

Lettura: dopo 6 partite l'heap e' +35 MB sulla prima e le tele +10 Mpx; oggetti 3D, scheletri e mixer sono stabili (nessuna scena trattenuta). Il tetto del guardiano memoria-938 e' 400 MB: 319 MB e' sotto. Gli stessi punti con gli agganci accesi crescono a ogni partita (284/669/1041/1636 MB): effetto dello strumento. Limiti: una sola serie per punto, solo partite di campionato, autoplay; non si misura il telefono reale. Il blocco alla 4a partita della prova di PO-1230 era un limite della sonda (solo 3 provini), non del gioco.
