# Giro 1685 (PO-1912): nella serie dei rigori il portiere para con le mani

Antonio, 23/12: «le parate dei portieri» irreali e sbilenche.

## Rapporto col giro 1628
Il giro 1628 (altro thread) ha gia' corretto il pallone appeso a mezz'aria e il salto in piedi prima del tuffo. Questo giro ci sta sopra e tocca
solo le PARATE: gol, palo e tiri fuori restano quelli del 1628. Il ramo contiene l'unione dei due lavori, col conflitto in `_attesa32` risolto
(guardia del portiere 1683 + barriera in piedi 1760).

## Misura (corpi accesi, passo fisso di 1/60 s, serie dei rigori e rigore del compagno: stesso blocco)
| parata | mano piu' lontana | testa dal pallone | quota | bacino prima del calcio |
|---|---|---|---|---|
| bassa a lato, prima | 0,34 | 0,35 | 0,82 | 1,03 |
| bassa a lato, ora | 0,31 | 0,78 | 0,55 | 0,83 |
| alta a lato, prima | 0,55 | 0,35 | 1,18 | 1,03 |
| alta a lato, ora | 0,28 | 0,71 | 1,85 | 0,85 |
| centrale, prima (tuffo sul posto) | 0,64 | 0,59 | 0,82 | 1,03 |
| centrale, ora (in piedi) | 0,27 | 0,46 | 0,55 | 0,82 |

Prima il pallone arrivava in faccia quanto sulle mani.

## Correzione (src/12, rosso `__CPM_NO_G1685`)
Portiere in guardia fino al calcio; pallone fino al punto alto o basso deciso dal motore; mani portate li' con la stessa presa dei giri 1680-1682;
clip che segue il volo; sul tiro centrale parata in piedi. Tempi, esito e probabilita' non cambiano. Il gancio di solo collaudo
`__CPM_VIS204_FORCE` accetta anche lato e altezza (src/15).

## Punizioni dei compagni parate
Usano lo stesso tuffo: ora la stessa presa (mano piu' vicina 0,88 → 0,51 u, misura di `rigore-reazione-1628`, a passi di 50 ms). In quel
guardiano l'istante del contatto sul rigore parato passa da 0,45 a 0,5 s di volo, perche' ora il pallone arriva fino alle mani; soglie invariate.

## Guardiano
`npm run rigori-parata-1685` (~3,5 min), verde + rosso.

## Non verificato
Telefono vero.
