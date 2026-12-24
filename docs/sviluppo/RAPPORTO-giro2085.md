# Giro 2085 · PO-2312 · finita l'esultanza l'eroe resta dove ha festeggiato

Voce nuova: «Dopo un gol o un assist l'eroe resta dove ha festeggiato, davanti alla camera».

**Misura.** Esito riuscito forzato a passo fisso, 11 s senza premere Continua (384x758, corpi accesi). Finita l'esultanza (~2,4 s) la guida normale dell'eroe tornava attiva e lo mandava al punto da cui era partita l'azione.

| Scena | Strada fatta dopo la festa | Fotogrammi di spalle |
|---|---|---|
| gi124 (assist) | 4,0 u | 37 su 103 |
| gi29 (assist) | 12,7 u | 29 su 84 |
| gi2 (gol) | 4,1 u | 204 su 214 |
| gi3 (gol) | 2,8 u | 32 su 209 |

**Correzione** (src/12, rosso `__CPM_NO_G2085`): alla fine dell'esultanza si segna posto e direzione, e la guida dell'eroe lo tiene li' finche' dura l'esito. Il segno si cancella all'uscita dall'esito o a un'esultanza nuova. Ora: strada 0 e nessun fotogramma di spalle nelle quattro scene.

**Provato e tolto:** far cambiare lato alla camera quando l'eroe si gira (non riduceva i fotogrammi di spalle).

**Non toccato:** nelle azioni fallite la camera parte alle spalle dell'eroe e gli gira davanti in 0,7-1,9 s.

**Guardiano** `npm run posto-2085` (~90 s, quattro scene, verde e rosso). Verdi: finale-1801, ritmo-1979, gol-diversi-1977, festa-libera-1806, cross-finale-1802, esultanza-fronte-1413, test:logic, mappa-unica. Gate completo non girato da qui (lo copre il treno).

**Prova insieme al giro 1892** (70d4ab5d, copia a parte): unione senza conflitti; pallone-vista-2084, compagno-1807, vista-compagno-2083 e finale-1801 verdi. posto-2085: 3 scene su 4 al primo colpo, gi29 una volta senza campioni e poi giusta 9 volte su 9; da qui la ripetizione dichiarata delle scene non giudicate.
