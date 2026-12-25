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
