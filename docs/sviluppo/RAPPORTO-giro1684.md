# Giro 1684 (PO-1911): sul pallone alla vita il portiere non si inchina

Antonio, 23/12: «le parate dei portieri» irreali e sbilenche.

## Misura
Secondo sguardo dopo i giri 1680-1683, 11 parate rifilmate da vicino. Nelle parate in piedi col pallone a 0,93-0,96 di quota (gi90, gi7) il
portiere si piegava con la testa a 0,97 u, lo sguardo al prato, mentre il pallone era ancora in aria; poi risaliva sul contatto.

## Causa
Sotto 1,05 di quota il riflesso in piedi suonava `mx-goalkeeper-catch`, una raccolta da terra: scende e risale. Serviva quando le mani dovevano
arrivare con la sola clip (giro 410); dal giro 1682 le mani le porta il corpo.

## Correzione (src/12, rosso `__CPM_NO_G1684`)
Fra 0,78 e 1,05 di quota si usa la presa in piedi (`mx-goalkeeper-catch-2`). Sotto 0,78 resta la raccolta bassa. Esito e probabilita' non cambiano.

## Risultato
Testa nei 0,4 s prima del contatto: 1,64-1,65 u (prima 0,97). Mano piu' lontana dal pallone: 0,27-0,34 u.

## Guardiano
`npm run inchino-1684` (~2 min): verde testa >= 1,40 e mani <= 0,55; rosso testa <= 1,20. Meno di 2 parate giudicate = rosso.

## Non verificato
Telefono vero.
