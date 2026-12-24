# Giro 1683 (PO-1910): il portiere aspetta il tiro in guardia

Antonio, 23/12: «le parate dei portieri» irreali e sbilenche.

## Misura
Portiere fotografato da vicino mentre si sceglie il tiro (rigore gi58, punizione gi13, tiro gi3, uno contro uno gi0): gambe quasi tese
(ginocchio 164-165 gradi), mani lungo i fianchi (0,22 u avanti al bacino). Le ossa della vecchia posa di guardia (`mixamorig…`) non esistono
sui corpi di oggi, quindi quella posa non aveva effetto.

## Correzione (src/12, rosso `__CPM_NO_G1683`)
Chi difende la porta attaccata, col pallone entro 40 u, usa la posa ferma dell'attesa in difesa del 7.999.32, che nel pacchetto e' la guardia del
portiere. Torna dritto col pallone in mano o finito il volo del tiro. Posizione, tuffo, esito e probabilita' non cambiano.

## Risultato
Ginocchio 118-125 gradi, mani 0,43 u avanti. Foto prima e dopo: `giri/giro1683/guardia-prima-dopo.jpg` nei file del progetto.

## Guardiano
`npm run guardia-1683` (~3,5 min): verde ogni scena <= 140 gradi, rosso mediana >= 155. Meno di 3 scene lette = rosso.
Verdi anche: volano-366, attesa-difesa, mani-riflesso-1682, mani-parata-1680.
`portiere-265` intermittente su «in corsa al calcio» (gi86, gi62, tiri fuori): lo stesso rosso c'e' sulla base c6b0fbe1 (2,38 u/s).

## portiere-1200
Il salto del bacino di circa 2 u (seme 1234, scena 5) cade in fase `playing`, dove il campo e' disegnato in 2D e il corpo 3D non si vede.
Il testimone ora porta la fase e il controllo giudica solo le scene (`hl_*`).

## Non verificato
Telefono vero; lotteria dei rigori (scena a parte).
