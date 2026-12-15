# Giro 1025 · PO-1214 — Scambio della maglia più fluido e curato

Richiesta di Antonio (15/12 21:58): «Migliora la fluidità e la qualità nello scambio della maglia» (foto dal telefono: i due con le mani
sul viso dell'altro, corpi che si compenetrano, pantaloncini con macchie grigie, partita sotto la pioggia).

## Difetti misurati (prima di correggere)

Sonda nuova `tests/visual/misura-1025.mjs`: scena dello scambio lasciata correre a passo fisso 1/60 s (`__CPM_DT60`) e ossa dei due corpi
disegnati a ogni fotogramma (testimone `__CPM_F1025`, solo banco).

| Difetto | Misura prima |
|---|---|
| Scatto delle braccia al cambio di gesto | mano a **13,7 u/s in un fotogramma** a t 3,92 (togli → scambio) e 6,62 (indossa → abbraccio); 79 fotogrammi sopra 3 u/s |
| «Abbraccio» a braccia tese davanti alle facce | mani **0,35 u DAVANTI** al petto dell'altro, petti a 0,68-0,70, teste a 0,58: nessuno tocca nessuno, le braccia s'incrociano davanti ai visi (la foto di Antonio) |
| Le due maglie nel passaggio si coprono | stessa quota (differenza 0,02 u): dalla camera una nasconde l'altra |
| Macchie grigie sui pantaloncini | fango del giro 866 = marrone quasi nero (0,085·0,055·0,026) mescolato sul bianco = grigio; sui pixel sporchi rosso−blu **−3,3** (grigio-azzurro) e bordo largo = alone |

Causa dello scatto: ogni gesto a chiavi della scena partiva dalla posa ferma (`{u:0}` vuota) mentre quello di prima finiva con le braccia
avanti; al cambio il mixer media i due a peso pieno e le braccia cadono a metà strada in un fotogramma.

## Cosa cambia (src/12)

- **Pose concatenate**: la prima chiave di ogni gesto della scena è l'ultima del gesto prima (stretta → togli → scambio → `indossa868` →
  `abbraccio868`). Due clip nuove: `indossa868` (infilarsi, parte da dove finisce lo scambio) e `abbraccio868`.
- **Abbraccio vero**: braccia aperte mentre si vengono incontro, poi petto contro petto (radici a 0,24 invece di 0,66, ognuno un poco alla
  sua sinistra così le teste passano di fianco), braccio destro sopra la spalla dell'altro e sinistro sotto il suo braccio; le mani le
  porta sulla schiena un IK a due ossa (`_abbraccio1025`/`_ik1025`, stessa geometria della presa 874, si disfa in testa al fotogramma con
  `_dis1025`), due pacche della destra. Avvicinamento e congedo in curva dolce.
- **Maglie nel passaggio**: una passa sopra e una sotto (±0,13 u a metà strada), si vedono entrambe.
- **Fango color terra**: la terra moltiplica il colore della stoffa per un marrone (beige-marrone sul bianco, più scuro sul colore) e il
  bordo della macchia è stretto: chiazze, non nebbia. Vale in tutte le partite col campo bagnato (giro 866).
- Rosso `__CPM_NO_G1025` (letto al caricamento): pose, abbraccio, maglie e fango di prima.

## Cosa NON cambia

Tempi della scena (TEMPI868), stretta di mano e presa (874), togliersi la maglia, scambio delle divise, parete delle maglie, quando la scena
parte, fango sull'asciutto (nessuno), quantità di fango (giro 866), salvataggi.

## Numeri dopo

| | prima (rosso) | dopo (verde) |
|---|---|---|
| mano più veloce in un fotogramma (dopo i primi 0,1 s) | 13,75 u/s | **5,61 u/s** |
| mani sulla schiena dell'altro (abbraccio tenuto) | −0,345 (davanti) | **+0,052** (dietro il petto) |
| petti / teste nell'abbraccio | 0,68-0,70 / 0,58 | 0,37 / 0,33 (vicini, non uno dentro l'altro) |
| differenza di quota delle due maglie | 0,024 | **0,262** |
| fango sui pantaloncini, rosso−blu | −3,3 (grigio) | **+11,7** (terra) |

Lo scatto residuo di 5,6 u/s è l'inizio di «togliersi la maglia» (braccia che salgono sopra la testa in 0,24 s): movimento vero, non salto.

Foto 412 prima/dopo: `docs/sviluppo/giro1025-scambio-prima-dopo.jpg` (stretta di mano col fango, passaggio delle maglie, abbraccio).

## Controlli eseguiti

- `npm run scambio-1025` (nuovo guardiano, riga src/12 della MAPPA): **verde passa, rosso visto** (F A M T tutti rossi, salto 13,75).
- `npm run maglia-868`: verde in tutti i bracci (verde, campione, rosso874, rossovero, rosso). Unica modifica: accetta `abbraccio868` oltre
  ad `abbraccio577` (stessa soglia).
- `npm run segni-866` (fango, usura, fiato): verde passa, rosso visto.
- `npm run mappa-unica`: verde. `npm run test:logic`: 51 su 51.
- `node tools/check-src.mjs`: ricomposto coerente.

**Non girati qui** (toccano la scena 3D: catena completa sul treno di GitHub Actions, come da istruzioni): gate 14/14
`validate-situations`, `partita-vera`, `save-compat`, `replay`, `career-critical`, catena grafica. Il cambio del fango tocca anche le
partite sotto la pioggia: chi giudica le foto con la pioggia (pelle-240, colori) lo vede nel treno.

## Resta aperto

- Il giudizio a occhio sul telefono: in headless la scena gira a passo fisso, la fluidità vera a 60 fps la vede solo Antonio.
- Le gambe nell'abbraccio sono vicine (piedi quasi a contatto): non misurato con un numero, solo dalla foto.
