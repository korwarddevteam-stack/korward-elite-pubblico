# Giro 3700 (PO-3927): il difensore non passa più dentro il portiere a terra

**Come è emerso.** `intorno-portiere-2725`, rosso su GitHub e poi una volta ogni tanto sul banco.

**Cosa si vedeva.** Dopo una parata respinta, con il portiere ancora a terra, il difensore che va a prendere il pallone gli passava dentro: 0,52 u fra i bacini, 7-9 fotogrammi. Scena naturale (banco gi62): 5 volte su 28.

**Causa.** Per aggirare il portiere si sceglie un lato (giro 2662), una volta sola. Se intanto il pallone rotola dall'altra parte, il punto da raggiungere finisce oltre il portiere e la strada gli passa attraverso.

**Correzione.** Se il difensore è già dall'altra parte di almeno 0,35 u, passa di lì. Rosso `__CPM_NO_G3700`.

| misura | senza | con |
|---|---|---|
| scene naturali con un corpo dentro il portiere | 5 su 28 | 0 su 20 |
| scena provocata (`__CPM_K3700`), distanza minima | 0,60 u, 6-7 fotogrammi | 1,17 u, 0 fotogrammi |

**Provato e scartato.** Spostare la spinta di chi esce palla al piede: non era lui. Allontanarlo dal corpo disegnato invece che dal punto logico: non serviva.
