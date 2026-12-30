# Giro 3822 (PO-4049): dopo il colpo di testa fuori il portiere non attraversa più l'eroe

- Visto nei filmati a passo fisso sulla 817 (gi90 «Colpo di testa potente», alto). Col pallone già sopra la traversa il
  portiere usciva di 4-5 u, l'eroe atterrava in corsa verso la porta (5,7 u) e i due si attraversavano: distanza minima 0,06 u.
- Causa: il punto del motore per il portiere sta a x 91. Il tiro di piede ha il limite del giro 2031, il colpo di testa no.
- Correzione (`src/12`, rosso `__CPM_NO_G3822`): dalla scelta in poi non viene più avanti di dove stava. Indietro e di lato come prima.
- Misure: 27 colpi di testa, 8 col portiere alle spalle dell'eroe prima, 0 dopo; 191 scene con tiro fuori e 191 con parata: nessun attraversamento.
- Guardiano `portiere-testa-3822`: verde esce 0 u, distanza minima 3,37 u; rosso 5,08 u e 0,06 u.
