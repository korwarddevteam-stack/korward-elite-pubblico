# Giro 1681 (PO-1908): il pallone preso resta fra le mani del portiere

Antonio, 23/12: «le parate dei portieri» irreali e sbilenche.

## Misura
Cinque prese filmate da vicino a passo fisso (gi0, gi9 due azioni, gi12, gi16): dopo la presa le mani stavano al petto (quota 1,36) e il pallone
all'inguine (1,05), a 0,32-0,50 u, per tutta la scena. Sulla presa alta scendeva a 0,85 con le mani a 1,9.

## Causa
Un altro scrittore riporta giu' il pallone a ogni fotogramma, e l'avvicinamento alle mani (blocco 1022, src/12) ripartiva ogni volta da li'.
Inoltre il pallone (raggio 0,20) stava a 0,24 dal busto: mezzo dentro la maglia, coi polsi dentro il pallone.

## Correzione (rosso `__CPM_NO_G1681`)
Il pallone riparte da dove l'ha lasciato il blocco della presa e dopo 0,35 s e' solidale alle mani. Al petto sta a 0,36 dal busto, mani a 0,17 dal centro.
Sulla presa alta, quando le mani si aprono, scende al petto con le due mani.

## Risultato
Mano piu' lontana a 0,17 u dal centro del pallone su gi0, gi9, gi12 (prima 0,32-0,34) e pallone all'altezza delle mani (prima 0,3 u sotto).

## Guardiano
`npm run presa-tenuta-1681` (~2 min): verde <= 0,27 u e mai oltre 0,2 u sotto le mani; rosso mediana > 0,3. Meno di 2 prese = rosso.

## Non verificato
Telefono vero.
