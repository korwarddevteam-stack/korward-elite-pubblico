# Giro 2482 · PO-2709 — la partita finita restava in memoria

**Voce:** memoria-938 rosso (776-816 MB alla 3ª partita, tre scene vive). Separare la sonda dal gioco, correggere le
perdite vere senza alzare la soglia.

## Cosa ho misurato

La tappa che giudica è «avvio-N-senza-__CPM» (dopo aver tolto tutti gli agganci `window.__CPM*` della sonda): quella
è il gioco. La tappa «avvio-N» con gli agganci è gonfiata dalla sonda (già 455-482 MB sulla 569) e non la uso.

**Bisezione** (2ª partita, senza agganci): 684 verde 354/362 MB · 685 rosso 540 · 686…699 rossi 536-575. Dentro
l'unione 685 i tre passi intermedi sono tutti rossi; il colpevole è il commit `98b0e36a` (giro 1840, PO-2067):
padre 344 MB e 1 scena, lui 533 MB e 2 scene. Il giro 1840 tiene una `Map` nome→funzione degli agganci `__CPM_*`
esistenti al montaggio della vista; le funzioni della partita prima restano nella mappa della partita dopo, e con le
loro chiusure tutta la vista e la sua scena.

**Istantanee della memoria** sulla 713 (analisi in streaming con le chiavi delle WeakMap trattate come deboli finché
chiave e tabella non sono raggiungibili): tolta la mappa, la scena vecchia restava viva per altre strade, una diversa a
ogni istantanea — chiusure del controluce 1705, trama del rilievo `_TELA1741`, geometria di un corpo in cache dei
livelli di dettaglio, il colletto `_COL1740.sc`. Tutte finivano nello stesso punto: un oggetto three che sopravvive fra
le partite (cache di modelli, teste, corpi, trame) porta un ascoltatore `'dispose'` messo dal renderer finito, e
`renderer.dispose()` non lo toglie. Da lì: renderer → contesto → tela → ascoltatore della tela → vista intera.

## Correzione (src/12, rosso `__CPM_NO_G2482`)

1. Il giro 1840 riconosce le funzioni con un `WeakSet` invece della `Map`: le riconosce senza tenerle vive.
2. Invece di rincorrere le cache una per una: quando un oggetto three riceve il suo primo ascoltatore `'dispose'` lo
   annoto con un riferimento debole (`_REG2482`). Allo smontaggio, prima del rilascio, conto sulla scena le funzioni
   `'dispose'` più frequenti per geometrie, materiali e trame (sono quelle del renderer della partita: stanno su quasi
   tutto ciò che ha disegnato) e le stacco da tutti gli oggetti annotati ancora vivi (`_stacca2482`). Niente cambia nel
   disegno né nei movimenti: tocca solo lo smontaggio.

## Numeri (memoria-938, `CPM_PARTITE275=3`, tappa senza agganci)

| braccio | 2ª partita | 3ª partita | scene vive |
|---|---|---|---|
| prima (713) | — | 776-816 MB | 3 |
| rosso `__CPM_NO_G2482` | — | 817 MB | 3 |
| verde, 7 corse | 388, 389 (2 corse da 2 partite) | 399, 407, 408, 413, 417, 426, **610** | 1 in 6 corse, **2 in una** |

- La scena della partita prima ora si libera (6 corse su 7).
- Fra 1ª e 3ª partita resta una crescita di ~60 MB: è la cache dei volti (teste 3 → 48 alla 3ª partita, trame 512×512
  +39, tele +78), che si ferma a 48 per scelta di Antonio (13/12: «le altre da escludere», niente cache 48→28). Non è
  una scena trattenuta.
- **Non chiuso:** una corsa su 7 (610 MB, 2 scene) tiene ancora la scena per una strada diversa; nelle tre istantanee
  prese dopo, la scena non c'era. Va presa con altre corse.
- memoria-938 resta quindi **rosso** sulla soglia 400 alla 3ª partita (399-426 MB): la soglia non l'ho toccata.

## Prove

- `npm run memoria-938:rosso2482` (nuovo, nel package.json): il guardiano deve uscire rosso col gioco di prima.
- `node ci-runner.mjs giro memoria-vera-1840` (guardiano del giro 1840 + 17 sentinelle): vedi riga sotto.

## Fuori ambito

- Il guardiano delle scene fuori campo aperte e chiuse più volte: giro 2483.
- La cache dei volti (decisione di Antonio, non tocco).
- Non confermato sul telefono.

## Catena del giro (`node ci-runner.mjs giro memoria-vera-1840`, 25/12 sera)

17 passi su 18 verdi: memoria-vera-1840, mappa-unica, test:logic, save-compat, replay, migrazione-194, design-system,
tema-unico, griglia-mobile, render-3d-023, tunnel-285, home-298, web-237, career-critical, gk-dive-sync, schermate-97 e
le altre sentinelle. **battito-264 rosso** (verde: divergenti 3 su 3, prima voce diversa al minuto 3): rosso identico
sulla 713 senza questa modifica (stessa riga «divergenti 3 su 3 coppie», copia pulita di HEAD), quindi non viene da qui.
Non è fra i rossi del treno grande di stanotte (commit 0aa41b37): da guardare a parte.

## Secondo pezzo (2482b): la corsa rara con due scene

Prese tre istantanee in più; nella terza (617 MB, 2 scene) la scena vecchia restava per una strada sola:
`TESTE470.fb590` → `WebGLFramebuffer` → contesto della partita finita → tela 410×773 → suo ascoltatore → vista intera.
È il framebuffer con cui la difesa delle teste (giri 590/1035, src/16) legge una riga della trama dalla scheda: stava in
`TESTE470`, che vive per tutta la sessione, ed era sempre del contesto della partita in cui era nato.

Correzione (src/16, stesso rosso `__CPM_NO_G2482`): un framebuffer per contesto in una `WeakMap` (`_fb2482`), che muore
col contesto; allo smontaggio della vista (src/12) le letture ancora in viaggio su quel contesto escono dalla coda
`Q1035` (`_lasciaGl2482`). Le letture e il confronto restano identici.

Misura (3 partite, tappa senza agganci): **1 scena in 5 corse su 5** (prima 2 corse su 10 con 2 scene). Da sola
403 MB alla 3ª partita; quattro corse insieme 431-444 MB (le corse in parallelo gonfiano il numero di 20-30 MB, i volti
cotti sono gli stessi: 38). Il residuo sopra la 1ª partita (355 MB) è la cache dei volti piena (48 teste).

## Terzo pezzo (2482b): il percorso del giocatore

La prova da giocatore sulla 721 (robot del thread «Provare ogni versione come un giocatore»,
`/mnt/project-files/giri/test-player-2516/bot721.mjs`: tocchi veri, niente `?cpmtest=1`, 2×) leggeva 520/805/674 MB al
fischio, senza raccolta forzata e con la scena in campo ancora montata. Rifatto lo stesso percorso con una copia del
robot che **forza la raccolta** e **conta scene e renderer vivi** (`Runtime.queryObjects` sul prototipo di
`THREE.Scene`/`WebGLRenderer`) al fischio, al ritorno in Home e ogni 40 passi.

⚠️ Trappola dello strumento: `queryObjects` senza `objectGroup` + `releaseObjectGroup` lascia l'elenco in mano alla
console di DevTools, che tiene vive le scene contate: i primi conteggi (1→2→4→5) erano in parte la sonda. I numeri
sotto sono col gruppo rilasciato.

**Istantanea nella Home dopo la 2ª partita** (corsa sulla mia versione, 4 scene contate, 2 reali): la scena della
partita restava viva da `window.__CPM_LUCE1676.F` (le luci del giro 1676, col loro bersaglio di disegno ascoltato dal
renderer finito: renderer → contesto → tela → vista), quella degli autografi da `window.__CPM_AUT883` (il pennarello e i
corpi). Lo stesso schema (`window.__CPM_X=stato` con dentro corpi e scena) l'hanno altre sette scene fuori campo.

**Correzione** (rosso `__CPM_NO_G2482`): `_spoglia2482` (src/12) lascia al testimone, allo smontaggio, i soli valori
semplici (numeri, testi, elenchi di valori, oggetti semplici di valori fino a tre livelli); le sonde leggono ancora
gli stessi campi. Chiamata allo smontaggio della partita (luci 1676) e di autografi 883, impegni 863, infermeria 1018,
ritiro 481, sala stampa 1187, ufficio 862, firma 1019, bordocampo 876 (in queste dopo lo smontaggio, `setTimeout 0`,
perché il rilascio legge ancora i campi dello stato).

| robot giocatore, GC forzato | Home dopo 1ª | Home dopo 2ª | fischio 3ª | fine corsa |
|---|---|---|---|---|
| 721 (corsa c) | 329 MB · 1 scena | 543 MB · 2 scene | 558 MB · 2 scene | pagina chiusa |
| 721 (corsa b, conteggio non rilasciato) | 323 · 1 | — | 779 · 4 | 983 · 5 |
| mia versione | **129 MB · 0 scene** | **144 MB · 0 scene** | 344 MB · 1 scena (quella in campo) | 347 MB · 1 |

Il robot non fa due volte lo stesso percorso (scelte e settimane diverse), quindi i bracci si confrontano sullo stesso
momento, non riga per riga. Non confermato sul telefono.

Catena del pezzo 2482b (`node ci-runner.mjs giro memoria-vera-1840 autografi-1184 sala-1187 ufficio-1169
infermeria-1183 ritiro-1182 bordocampo-1173 firma-1178 impegni-863 zona-mista-2048`): **25/27 verdi**. Rossi:
battito-264 e bordocampo-1173 («B prato: verde 6.97 < 2 x rosso 3.54»), entrambi identici sulla 713 senza questa
modifica (copia pulita di HEAD). volti-gpu-590 (giro precedente) nel braccio rosso «non giudicato» sia sulla 713 sia qui
(5-7 trame lette, ne servono 10): strumento, non questa modifica.

## Quarto pezzo (2482c): i testimoni nati durante la partita

Robot da giocatore (tocchi veri, niente banco, 2x, GC forzato due volte prima di ogni lettura, scene contate con
`queryObjects` e gruppo rilasciato), tre bracci nello stesso momento, 3 partite:

| | Home dopo 1ª | Home dopo 2ª | fischio 3ª | fine corsa |
|---|---|---|---|---|
| 722 | 330 MB · 1 scena | 545 MB · 2 scene | 548 MB · 2 | 539 MB · 2 |
| 724 | 333 MB · 1 | 542 MB · 2 | 558 MB · 2 | 573 MB · 2 |
| 724 + 2482b | 324 MB · 1 | 353 MB · 1 | 357 MB · 1 | 369 MB · 1 |
| 724 + 2482c | 138 MB · 0 | 169 MB · 0 | — | 378 MB · 1 (partita in corso) |

La 724 non e' peggio della 722 (i 1034 MB del collaudo sono senza raccolta). Con 2482b restava la scena della
partita finita fino alla partita dopo: istantanea nella Home dopo la 1ª partita → `window.__CPM_FOLLA129.corpi2705`,
una funzione della folla (giro 2705) che chiude sulla scena. Correzione: al montaggio di ThreeMatchView si
annotano i testimoni-oggetto `window.__CPM_*` gia' presenti (WeakSet); allo smontaggio ogni testimone-oggetto
semplice NATO durante la partita passa da `_spoglia2482` (restano numeri, testi, vettori). Rosso: `__CPM_NO_G2482`.
Catena `giro memoria-vera-1840 event-ledger`: vedi sotto.

Catena `giro memoria-vera-1840 event-ledger` su 724+2482c: 18/19 verdi; rosso solo battito-264, gia rosso sulla 713 senza modifiche (pre-esistente).
