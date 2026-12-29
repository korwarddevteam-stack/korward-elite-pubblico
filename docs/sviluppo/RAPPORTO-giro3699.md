# Giro 3699 (PO-3926) — prove rosse sui portieri e sui tiri

Solo prove. Nel gioco entra un gancio di solo banco (`__CPM_K3365`, letto sotto `?cpmtest=1`): chi esce palla al piede parte col portiere 2,4 u davanti.

| Prova | Perché era rossa | Cosa cambia |
|---|---|---|
| intorno-portiere-2725 | i bracci rossi non trovavano più il caso: gi16 passa a 0,63-0,76 u contro i 0,75 chiesti, e il difensore palla al piede non incontra più il portiere | rosso 2725 giudicato su gi62 (0,09 u); caso palla al piede messo in scena dal gancio, uguale nei due bracci: verde 0 fotogrammi, rosso 7-8 su gi62 e gi3 |
| passi-portiere-1689 | il rosso dipende da quanta strada resta al portiere: 0,37 sul runner contro 0,40 chiesti | verde più severo (0,1 invece di 0,2: misurato 0-0,08); rosso 0,3 nell'insieme e 0,15 per scena |
| portiere-fluido-2268 | sul runner lento il tempo per scegliere scadeva al fotogramma 13; e gli scatti di gi6 e gi70 vanno da 0 a 9 a caso | sceglie la sonda (`__CPM_NO_ESIT2112`); B rosso si conta su gi1, gi3, gi97, soglia invariata |
| tiro-subito-3697 | sul runner contava l'avversario che si tira il pallone sul piede (1,07 u) prima di portarlo avanti | conta quanto il calcio parte più indietro di dove il pallone era arrivato: verde 0 in otto scene, rosso 1,6 |
| tiro-346 | 20 s non bastavano al runner per mettere il pallone in scena: partiva da x 32, il posto della scena prima | attesa fino a 120 s; senza pallone in scena il tiro è «non giudicato», cioè rosso |
| testa-146 | braccio «rete» (una regola spenta apposta): 1,11 u contro 1, un fotogramma di cross sul runner | una scena fra 1 e 1,5 u si rifà una volta; il difetto vero sta a 3 u, soglie invariate |

**Aperte, dichiarate**
- `testa-vera-63`: sul runner in 130 s di partita non capita nessun colpo di testa. In quattro partite vere a passo fisso (semi 4, 5, 6, 7101) la quota all'impatto è 2,12-2,46 col gioco e 2,17-2,31
  col suo rosso: il difetto non si rivede più nemmeno spegnendo altre sei regole della testa. Serve un braccio rosso nuovo.
- `testa-380` (compagno che incorna, area di un altro thread): 0 scene su 6, la clip in uso è `testa3296`; era già rossa nel blocco dei rilasci.
