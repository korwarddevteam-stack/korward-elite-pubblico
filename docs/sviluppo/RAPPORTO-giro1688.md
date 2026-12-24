# Giro 1688 (PO-1915): dopo la parata il portiere si rialza dove sta, e ricade col suo tempo

Antonio, 23/12: «le parate dei portieri» irreali e sbilenche; 24/12: «Spingi». Seconda passata, sulla 7.999.685.

## Misura
24 scene di parata filmate a figura intera, passo fisso di 1/60 s, compresi i rigori della serie. Guanti sul pallone in prese e tuffi; nessun
tuffo visibilmente in anticipo o in ritardo. Due difetti:
- in 7 tuffi su 7 (gi1, 3, 5, 52, 53, 90, 151), 0,23 s dopo essersi rialzato, il corpo si spostava di circa 1 u in UN fotogramma; anche nelle respinte
  in piedi lontane (0,66 u). Dopo la presa alta sul cross (gi17) il corpo tornava indietro di 4,8 u col pallone in mano;
- nella presa alta (gi17) dopo il contatto la clip girava 4,2 volte piu' in fretta: il bacino scendeva da 1,70 a 1,07 u in 0,1 s.

## Causa
La clip sposta il corpo rispetto al punto logico del portiere, e una correzione (giri 410, 1200, 1408) lo tiene sul pallone. A gesto finito la
correzione si spegneva di colpo e il corpo tornava sul punto logico. La velocita' della clip, calcolata per arrivare in tempo sul pallone, restava anche dopo.

## Correzione (src/12, rosso `__CPM_NO_G1688`)
A gesto finito il punto logico passa dove sta il corpo, e il resto della correzione si spegne in 0,8 s. Dopo il contatto la clip della presa gira al
massimo a 1,15. Esiti e probabilita' non cambiano.

## Guardiano
`npm run rialzo-portiere-1688` (~4 min), scene gi3 (2), gi53, gi90, gi17: verde salto <= 0,4 u e discesa della testa <= 7 u/s; rosso almeno un tuffo con salto >= 0,7 u e
discesa >= 9 u/s (gi17). Misurato: gi3 0,14 / 1,03 u · gi90 0,22 / 1,09 u · gi17 4,1 / 12 u/s. Gate 14/14, impronta 00001505. portiere-410: braccio verde girato, il rosso non ha finito in tempo sul banco (respinta-1686 verde al secondo tentativo).

## Aperto
Serie dei rigori: a fine gesto resta un passo di 0,25 u in un fotogramma. Telefono vero non provato.
