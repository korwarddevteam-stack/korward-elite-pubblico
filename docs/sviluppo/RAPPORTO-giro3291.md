# Giro 3291 · PO-3518 · Rovesciata: un salto solo e il piede sul pallone

**Richiesta**: segnalazione dal thread della campagna sulla 7.999.778 (gi1, gol): il piede non tocca mai il pallone, che resta attaccato al corpo. Rientra nel compito di Antonio sui gesti più naturali.

**Difetto** (ossa disegnate, a ogni fotogramma): il salto è già nella clip e sopra si sommava il salto procedurale (1,8 u nella rovesciata, 0,55 al volo). Bacino a 3,0 u; il punto d'attesa del pallone saliva col corpo; l'eroe avanzava di 5 u in aria e sulla schiena, così al calcio il piede era a 0,8-0,9 u dal pallone. Nei tiri al volo il corpo si staccava da terra mentre caricava.

**Correzione** (`src/12`, rosso `__CPM_NO_G3291`): niente salto procedurale quando c'è il corpo 3D; rovesciata sul posto (1 u); il pallone sale e spiove sul punto dove sarà il piede. Esito, durata e probabilità non cambiano.

**Misura**: bacino 1,2 u (era 3,0), piede-pallone 0,11 u al calcio (era 0,79); al volo bacino 0,98 prima del calcio (era 1,5). gi41 e gi1 fallita uguali.

**Guardiano**: `npm run rovesciata-piede-3291` (~2 min, due bracci). Riparati `rovesciata-69` (non conosceva il punto d'attesa del 2187) e `volee-62` (il rosso ora spegne anche 2129 e 2539).

**Verdi**: rovesciata-piede-3291, rovesciata-69, rovesciata-spalle, volee-cade-2539, volee-62, incornata-al-volo-2969, sfiorato-festa-2781, mappa-unica.

**Rossi non di questo giro** (uguali sul commit prima, bb50881e): tiro-vero-2129 (braccio rosso), gesture-window («sonda cieca»).

**Non girati**: catena completa, partita-vera.
