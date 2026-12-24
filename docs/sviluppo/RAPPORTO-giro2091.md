# Giro 2091 / PO-2318: la tuta del mister vista da vicino

Richiesta: Antonio 24/12, «migliora tutti i dettagli 3D».

**Difetto.** Da vicino la tuta aveva due chiazze scure sulle spalle, la riga chiara della spalla spezzata e a denti di sega, la cerniera a grani e nessun colletto.

**Causa.** Il disegno era dipinto in una trama da 512 punti sulla mappa del corpo: il colletto era «tutto quello che sta nel 7 % più alto» (sulla spalla quasi piana diventa una chiazza), le righe seguivano l'angolo per triangolo.

**Correzione** (src/12). La tuta è il motivo 9 dello shader delle maglie, calcolato sulla posizione a riposo: colletto largo uguale, profilo lungo la spalla, cerniera con dentini e cursore, più pieghe e cuciture della stoffa. Tolto il profilo sul fianco (di faccia erano due schegge chiare sotto le ascelle). Stesso programma dei calciatori anche per il medico senza stemma; la trama da 512 della tuta non si dipinge più. Rosso `__CPM_NO_G2091`.

**Misura** (`npm run tuta-2091`, maglia vera ridisegnata a riposo):

| | prima | dopo |
|---|---|---|
| denti del profilo (mm) | 0,183 | 0,057 |
| chiazze scure (cm²) | 43,1 | 0,7 |
| ondulazione della cerniera (mm) | 0,147 | 0 |

**Prove verdi:** tuta-2091, tuta-1106, tuta-876, mister-tuta, mister-1248, infermiera-1049, panchina-2112, stemma-1838, stemma-1992, stoffa-1741, colletto-1835, colletto-2088, abito-573, mappa-unica.

**Controlli toccati (soglie invariate).** tuta-1106 misura la trama di prima, quindi spegne il 2091 nei due bracci. abito-573 e mister-tuta: «calzoncini interi sopra i pantaloni» in premiazione era un falso rosso, il testimone cercava `vita573` solo a inizio chiave e dal giro 1705 la chiave comincia con `l1705|`; ora la trova.

**Non girati:** gate, partita-vera, sentinelle, budget-1631, pelle-240 (al treno).
