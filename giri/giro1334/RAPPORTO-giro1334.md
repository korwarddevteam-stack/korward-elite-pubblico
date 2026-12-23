# Giro 1334 · PO-1561 — highlights: la postura delle spalle rifaceva lo scheletro dieci volte per corpo

Voce: fluidità degli highlight col processore x2/x4 (coordinatore 22/12, blocco 1330-1339).

## Misura (highlight gi14 e gi50, GLB acceso, notte, 412 px)
Profilo CPU a x4, 5 s: ciclo JS 1.675 ms, di cui disegno 899, `_updateAvatarMixerLod` 437 → **`_corrPostura23` 292**
(+ `_spalle146` dentro), il mixer vero e proprio solo 123. Animazioni dei corpi nascosti: 0,26 ms a fotogramma (trascurabili, non
toccate). Materiali ricompilati: nessuno. Disegni: 262 a fotogramma (130 corpi con scheletro): lavoro grande, fuori da qui.

Con processore normale: `_corrPostura23` 11 chiamate e **3,34 ms a fotogramma** (`_spalle146` 2,66 dentro).

## Causa
Ogni ritocco di un osso chiamava `updateMatrixWorld(true)` sul suo sotto-albero (braccio, mano, dita) e la regola 146 partiva
rifacendo il corpo intero: ~1.150 matrici composte per corpo. Tutte le letture passano già da `getWorldPosition`/`_qW908`, che
rifanno gli antenati dell'osso letto: quei ricalcoli non cambiavano alcun numero. In più ogni lettura risaliva 12 livelli fino alla scena.

## Correzione (src/12)
- i ricalcoli intermedi si saltano (`_umw1334`), il corpo si rifà UNA volta alla fine (matrici fresche come prima);
- le ossa che la postura non tocca (spine_02, bacino e sopra) si calcolano all'ingresso e restano ferme durante il ritocco
  (`_gela1334`): la lettura della mano risale 5 livelli invece di 12.
Rosso `__CPM_NO_G1334` = il comportamento di prima.

## Dopo
- matrici composte per corpo: **1.151-1.359 → 243-281**;
- postura in partita: **3,34 → 1,23 ms a fotogramma** (`_spalle146` 2,66 → 0,76), processore normale; a x4 ~13 → ~5 ms;
- JS del fotogramma a x4 (mediana, banco rumoroso ±15%): gi14 84 → 66 ms, gi50 108 → 71 ms;
- ossa locali **identiche al bit** in 41 corpi, matrici finali uguali a un ricalcolo completo.

## Guardiano
`npm run postura-1334`: stesso stato per corpo, verde e rosso nella pagina; scarto ossa 0, matrici fresche, tempo ≤ 0,6x
(misurato 0,29x); `CPM_ROSSO1334=1` esce rosso (1,08x). Righe MAPPA `src/12-|src/13-` e file.

## Altri controlli
Verdi: serata-261, piedi-252, cerimonie-192, test:logic 81/81, mappa-unica.
spalle-146 esce «verde con rilievi» (avambraccio/statura fuori da [0,12, 0,155]) **identico anche col gioco senza la modifica**
(provato col rosso forzato nel build): rilievo già presente, non di questo giro.
Non girati: validate-situations e partita-vera (al treno).
