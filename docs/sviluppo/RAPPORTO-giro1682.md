# Giro 1682 (PO-1909): anche nella parata in piedi si para con le due mani

Antonio, 23/12: «le parate dei portieri» irreali e sbilenche.

## Misura
Parate in piedi filmate da vicino: mani a 0,5-1,0 u dal pallone (gi88, gi115, gi90). Su gi115 il portiere correva da z -3,3 a -5,6, cioe' dalla
parte opposta, e poi di corsa a -0,4, col pallone preso a -1,7. Il gesto spariva nello stesso fotogramma del contatto.

## Causa
La rimira sul pallone in volo (giro 229, nata per il tiro sbagliato) valeva anche sulla parata, dove il punto d'arrivo si sa gia'. E la vita del
gesto finiva con l'arco.

## Correzione (src/12, rosso `__CPM_NO_G1682`)
Sulla parata il portiere va dritto sul punto d'arrivo in poco piu' di mezzo volo; le due mani vanno sul pallone con lo stesso meccanismo del giro 1680;
il gesto si chiude 0,45 s dopo il contatto. Esito e probabilita' non cambiano.

## Risultato
Mano piu' lontana dal pallone, stesso punto di parata a 1,2 u di lato: gi88 0,40 (prima 0,65), gi165 0,35 (0,73), gi9 0,49 (0,67), gi115 0,25 (0,26).

## Guardiano
`npm run mani-riflesso-1682` (~2,5 min): verde ogni scena <= 0,55 u e mediana <= 0,46; rosso mediana >= 0,55. Meno di 2 parate in piedi = rosso.

## Non verificato
Telefono vero.
