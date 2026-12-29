# Giro 3654 (PO-3881) — prove rosse rimaste su tiri e portieri

Solo prove. Nel gioco entra un gancio di solo banco (`__CPM_BIS719`, letto sotto `?cpmtest=1`).

| Prova | Perché era rossa | Cosa cambia |
|---|---|---|
| tuffo-719 | il secondo tuffo dall'altra parte non capita più da solo in partita | lo provoca `__CPM_BIS719`, uguale nei due bracci, una volta per scena; verde 0 fotogrammi opposti su 189, rosso 61 su 190 |
| tiro-346 (rosso A) | sul runner lento il pallone tornava indietro in 6 scene su 6, ma la bozza del taccuino lo scriveva in 4 | giudica il pallone in tutte e 6 le scene (prima 5) e la bozza in almeno 3 |
| portiere-1200 (rosso) | avanzata 1,39-2,45 u e 21 fotogrammi fuori quadro contro soglie di 1,5 e 20 | giudica lo scostamento di lato: 13 tuffi su 18 oltre 1,5 u, verde mai oltre 0,06 |
| portiere-265 (rosso 3434) | la regola dei pali del giro 3651 corregge lo stesso difetto | il braccio rosso le spegne tutte e due (z 5,39) |
| portiere-715 | sul runner lento gi165:1 ha un volo di 0,64 s: chiesti 1,28 u da fermo, fatti 1,19 | sotto 0,7 s vale 2,8·t² (uomo che parte da fermo, circa 5,6 m/s²); senza la regola resta a 0 |
| portiere-410 | col volo di 0,43 s il registro leggeva stacco e contatto a fotogramma intero (0,36 e 0,40): 0,04 s contro 0,08 chiesti, col portiere già in volo | stacco interpolato, contatto con le mani a fine arco |
| volo-482 | si sceglieva a tempo fisso: 1-2 campioni della corsa sui 3 chiesti | si sceglie dopo 4 campioni disegnati della scelta; dieci scene su dieci giudicate |

Verificato e chiuso: il riquadro dell'esito prima del tiro del compagno era un effetto del banco. In 30 partite vere, 43 occasioni che
aspettano il tiro del compagno: 34 col tiro già respinto o parato a schermo, 9 col tiro del compagno già finito e il pallone oltre la linea di fondo.

Non di questo thread: giro-731 (la macchina dei controlli: 815 rimandati non finiscono in 4 ondate) e parata-838 (scena fuori partita).
