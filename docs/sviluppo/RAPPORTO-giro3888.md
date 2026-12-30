# Giro 3888 · PO-4115 · La rincorsa delle punizioni

Antonio 30/12: «va data la rincorsa delle punizioni».

## Prima
Dopo la scelta chi calcia restava fermo 0,7-0,9 s (la scena dell'esito partiva al rallentatore) e poi faceva meno di 3 u, partendo a 3,6 u dal pallone. Nessun passo indietro.

## Ora (src/12, src/15 per la durata della scena)
- Passi all'indietro in diagonale per circa 3 u mentre la scena si apre, con la clip del passo indietro legata alla strada fatta.
- Pausa di 0,12 s, poi corsa da 4,8 u in 2,1 s che accelera, piede d'appoggio accanto al pallone, calcio, accompagnamento (il calcio e' quello dei giri 3593/3614/3615).
- Dalla scelta al tocco 2,15 s (prima 2,5). Se si sceglie nel primo istante i passi indietro vanno un quinto piu' svelti e il tocco arriva a 3,4 s.
- Punizione del compagno: la camera parte 15,4 u indietro e segue la corsa fino a 11 u.
- Vale per ogni tiro e per la palla in area. Le punizioni degli avversari non hanno una scena 3D: niente da cambiare.

## Prove
Guardiano `rincorsa-punizione-3888` (quattro casi, rosso `__CPM_NO_G3888`). `punizione-926` leggeva se i corpi sono accesi all'inizio della partita, prima che le clip fossero arrivate: ora a scene finite.

## Trovato dai controlli
Con la rincorsa a tempo vero il portiere non si tuffava piu' sulla bordata che esce di poco: la regola «un tuffo ogni tre secondi» (7.603) leggeva la sua attesa del calcio come un secondo tuffo e lo toglieva, ogni volta che i fotogrammi durano uguale. Ora la regola non guarda il tempo fermo (`punizione-fuori-62` verde).
`punizione-camera-1766`: la camera si misura dal calcio, perche' prima accompagna la rincorsa. `punizione-62`: il braccio rosso balla, ripetizione dichiarata fino a 4 pagine.
