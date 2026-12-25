# Giro 2475 · PO-2702 · I tamburi della curva hanno chi li suona

**Difetto (visto in un derby di notte, seme 32, gi14).** Nelle gare che contano (derby, finali, gara del titolo) i quattro tamburi per curva erano dischi chiari sospesi sulla ringhiera, con la pelle verso il campo e una mazza che batteva da sola: nessuno li suonava.

**Cosa cambia.** `tamburi1736` (src/11): il fusto è un po' più piccolo e di sbieco; dietro c'è un tifoso (gambe fino al gradino, maglia, sciarpa e berretto nei colori della squadra, viso) e le due braccia battono una pelle per mano, a mani alterne e col tempo di prima. Ogni tamburo ha la sua fase.

**Costo.** La stessa mesh a istanze e lo stesso materiale: nessun disegno e nessun programma in più. Triangoli degli otto tamburi: 1.472 → 3.424, solo nelle gare che contano.

**Guardiano.** `npm run tamburini-2475`: primo piano su un tamburo di casa e uno ospite, disegnato con e senza la mesh. Larghezza all'altezza della testa 0,174 u col giro e 0,074 u senza (soglia 0,14); mani che si muovono; un disegno solo; tetto di 3.600 triangoli. Rosso: `CPM_ROSSO=1` (`__CPM_NO_G2475`).

**Controlli.** Verdi: tamburini-2475 (verde e rosso), derby-1736 (verde e rosso), folla-499, mappa-unica, test:logic, budget-1631 di notte. budget-1631 non forza una gara che conta, quindi i tamburi possono non esserci: dice che il resto non è cambiato, non quanto pesano i tamburi. Non girati: le sentinelle, budget-1631 con la pioggia, un telefono vero.
