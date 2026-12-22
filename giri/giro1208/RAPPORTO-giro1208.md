# Giro 1208 (PO-1434) — braccio-908: il braccio rosso non vedeva più lo scatto

## Rimisura sulla 7.999.531
- Verde (il gioco di oggi): 2,1-2,7° su entrambe le clip dell'applauso. Il tetto è 7°, quindi il gioco va bene.
- Rosso `__CPM_NO_G908`: 5,97°. Nel treno della notte 17-18/12 era 6,02°. Sta sotto il tetto, quindi il guardiano non vede più il difetto che dichiara di guardare.

## Causa: è il controllo
Ho fatto la bisezione con il solo braccio rosso, fra la 7.999.353 (10,0°) e la punta del ramo (571 commit su src):
- primo commit «basso»: ee66eeed, «Unisce giro 1029 vagone 1» (7.999.385);
- genitore 0313e16f: 11,2°.

Il giro 1029 ha fermato bacino e gambe della clip `idle` dei corpi CGTrader (`_idleCalmo1029`, src/11). Lo scatto del giro 908 nasce quando la conversione da matrice a quaternione cambia ramo su ossa con scala non uniforme. Con le gambe ferme il braccio passa vicino a quel ramo, ma lo scatto resta a metà.

Rimisura sulla 7.999.531 (saluto della serata, «clap twice hand up», al rallentatore):

| Bracci | Scatto massimo |
|---|---|
| solo `__CPM_NO_G908` | 5,97° |
| solo `__CPM_NO_G1029P` | 2,44° |
| tutti e due | 11,6° e 11,6° (due corse, a 0,26 s come nel giro 908), 10,6° nella corsa del guardiano |

## Correzione (solo controllo)
Il braccio rosso di braccio-908 porta anche `__CPM_NO_G1029P`, cioè le condizioni del giro 908. Da solo quell'interruttore non fa scattare il braccio, quindi il rosso misura ancora la regola delle spalle. `CPM_NO1208=1` rimette il rosso di prima.

## Misura finale
✅ braccio-908: verde 2,09° e 2,73°, rosso 10,62°.
