# Giro 3588 · PO-3815 — Costruire lo stadio a pezzi mentre la partita si prepara

**Richiesta.** Seguito del giro 3587 («Accorciare le attese durante e dopo la partita»): dopo «Gioca vs» la pagina resta
ferma mentre si monta la scena 3D nascosta. Il 3587 ha spezzato il montaggio, ma `buildStadium` (src/11, ~1 s a CPU x4)
restava un pezzo unico. Coordinatore 28/12 23:05 UTC: «Vai avanti con buildStadium … parti da quel codice e verifica che
i 32 stadi e Salerno restino identici a vista».

**Base.** main 798 (con l'Arechi e il 3481) + 3587 (30b0790a8, al treno per la 799).

## Cosa cambia
- src/11: il corpo di `buildStadium` diventa il generatore `buildStadiumG3588`, con 20 punti di cessione
  (`yield;/*3588*/`) davanti a istruzioni del primo livello: fra le quattro tele della folla (`makeCrowdTex`), prima delle
  quattro tribune (`addStand`), del bordo (`bordo1679`), della folla 3D e ogni ~80 righe. Nel corpo nessun caricamento
  asincrono, nessun `Math.random`: lo stesso ordine di istruzioni dà lo stesso stadio.
- `buildStadium(...)` resta con la stessa firma e lo fa girare tutto in un colpo: serate, cerimonie e src/16 non cambiano.
- `_stadio3588(...)` lo fa avanzare a pezzi; src/12 (montaggio a pezzi del 3587) chiama `yield* _stadio3588(...)`.
- Interruttore: `window.__CPM_NO_G3588` (lo stadio torna in un colpo). Testimone `__CPM_W3588 {cessioni}`.
- Fuori ambito: niente spostato dentro buildStadium (`_an3528` e i nomi dell'Arechi restano dove sono; la riga di
  `_roofFor` del thread stadi non si scontra), niente disegno né corpi.

## Misure (banco v2 412x915, filo acceso `CPM_FILO=1`, corpi accesi, COMEVERO703, CPU x4, salvataggio Ferretti)
Sonda `fermo.mjs` (copia in /mnt/project-files/misure/giro3588/), 5 corse per braccio alternate (B A A B A B B A A B):

| | fermo più lungo dopo il tocco | formazioni dopo il tocco | campo |
|---|---|---|---|
| acceso (3588) | 0,47 · 0,56 · 0,55 · 0,63 · 0,39 s | 2,3 · 2,6 · 2,2 · 2,4 · 2,0 s | 30,9-37,6 s |
| spento (solo 3587) | 1,33 · 1,54 · 1,43 · 0,92 · 1,37 s | 3,0 · 5,4 · 5,1 · 2,4 · 4,5 s | 29,5-39,9 s |

Nessuna sovrapposizione sul fermo; il tempo al campo resta nel rumore del banco (non si allunga). Il pezzo più lungo del
montaggio intero (`__CPM_W3587.max`) resta ~1,0-1,2 s in entrambi i bracci: è un'altra istruzione del montaggio, non lo stadio.
Non confermato sul telefono.

## Stadi identici a vista
Impronta di scena (`tests/visual/lib/impronta-3588.mjs`: oggetti, pose, geometrie, materiali, pixel delle tele):
- 36 stadi (31 grandi club, Salerno, 3 club qualunque) col `buildStadium` di prima (HEAD senza 3588) e con quello nuovo:
  **36 su 36 uguali**.
- Costruiti a pezzi con una pausa vera fra ogni pezzo, `Math.random` e un altro stadio costruito in mezzo, contro in un colpo:
  **36 su 36 uguali**.

## Guardiano
`npm run stadio-3588` (riga `src/1[17]-`): verde = 36 impronte uguali, ≥15 cessioni per stadio e nella partita vera, zero
errori; rosso `__CPM_NO_G3588` = 0 cessioni e nessun testimone, e il guardiano lo vede. Misurato: verde 20 cessioni
in ogni stadio e nella partita; rosso 0.

## Catena
`node ci-runner.mjs giro stadio-3588`: 18/18 sulla base dell'Arechi (69e7b3b9 + 3481 + 3587) e 18/18 sulla build
finale (main 798 + 3587 + 3588). Sopra la 798 (stadi coperti in parte, 4e9f9fc0) le 36 impronte restano uguali
fra prima e dopo il 3588 e `npm run stadi-veri-3528` e' verde.

Sonde e misure: /mnt/project-files/misure/giro3588/ (fermo.mjs, imp88.mjs, tr11.cjs che inserisce gli yield, ab88.txt).
