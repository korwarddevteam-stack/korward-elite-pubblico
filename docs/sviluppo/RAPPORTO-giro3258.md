# Giro 3258 · PO-3485 — La cerimonia non si ferma a costruire il mister

Richieste: Antonio 27/12 «Sbaglio o la qualità del 3d è minore e più scattosa?» e «ottimizza le prestazioni di
caricamento delle scene 3D, ci vuole un pò prima che compaiano».

## Causa

Premiazione, festa e scambio di maglia costruivano il mister (corpo, maglia, maniche, trama) tutto insieme nel primo
fotogramma della cerimonia. Sul banco da 0,38 a 0,72 s di lavoro in quel fotogramma, a seconda della prova.

## Correzione (`src/12`, `src/15`), rosso `__CPM_NO_G3258`

Dal minuto 80, quando a schermo c'è il campo dall'alto e la scena 3D è sospesa, il mister si prepara un pezzo per
fotogramma (otto pezzi). La cerimonia prende quello pronto. Se non ha finito si torna alla via di prima.

## Prima e dopo (banco, due bracci insieme)

| | prima | dopo |
|---|---|---|
| costruzione dentro la cerimonia | 380-717 ms | 0 ms |
| mister | in campo, stessi materiali e vestito | uguale |

Il pezzo più lungo va da 177 a 241 ms sul banco (352 in una prova a macchina carica): cade sul campo dall'alto, non sulla
cerimonia. Tempi del banco, non del telefono di Antonio.

Verificato anche: all'apertura della premiazione il mister c'è dal secondo fotogramma, col suo viso. Il difetto
sospettato «mister assente per un secondo» non esiste.

## Controlli

Nuovo `npm run cerimonia-pronta-3258` (circa 45 s, verde e rosso). Una prova su dieci era uscita rossa: il controllo
confrontava il vestito anche nell'ordine in cui le voci erano state scritte; ora confronta solo il contenuto.

Verdi: mister-1248, figurina-mister-896, scambio-1031, memoria-275 (heap 255 MB), mappa-unica; premiazione-1561 braccio verde
e rosso (il rosso da solo, circa 9 minuti: nella coda superava i 700 s).
Rosso già prima di questo giro: festa-1616, stessi tre punti sulla pagina del commit precedente (mani sulla faccia 46/47, secchio 0,10 m).
Non girati: gate, partita-vera, sentinelle, spalle-146, pelle-240, budget-1631, career-critical.
