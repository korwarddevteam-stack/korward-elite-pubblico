# Giri 2268-2272 · PO-2495..2499 · il portiere fluido fuori dal tuffo

Priorità del PO, 25/12: «ora concentriamoci sul realismo, la fluidità dei movimenti (braccia, gambe, ecc)». Solo aspetto: esiti e probabilità non cambiano.
Metodo: ossa del portiere avversario a ogni fotogramma, passo fisso di 1/60 s, 8 azioni, prima e dopo.

| Giro | Difetto misurato | Correzione (`src/12`) | Rosso |
|---|---|---|---|
| 2268 / PO-2495 | nell'attesa ogni passetto staccava il piede di 6-7 cm in un fotogramma (gambe 15 gradi per fotogramma); ginocchio che si ribaltava di 60-80 gradi col piede sotto il bacino; piede piantato che cambiava direzione di 60 gradi di colpo | `_alza2268`; `_gambaC1958`: la piega della posa ruota con la gamba, ginocchio al massimo 900 gradi/s; direzione del piede sfumata in `_passi469` | `__CPM_NO_G2268`, `__CPM_NO_G2268B` |
| 2269 / PO-2496 | finita la clip del tuffo il bacino saltava di 0,5 u in due fotogrammi | il punto logico passa dove sta il bacino a fine clip | `__CPM_NO_G2269` |
| 2270 / PO-2497 | con le mani alla testa il corpo scivolava di 0,7 u; si voltava a 9-11 rad/s; un compagno che passava lo spingeva | resta sul posto, rotazione al massimo 3,4 rad/s, cede chi passa | `__CPM_NO_G2270` |
| 2271 / PO-2498 | si toglieva dalla camera a 11 u/s da fermo; a fine parata omeri e avambracci giravano di 44-54 gradi in un fotogramma a mani ferme | prende velocità, al massimo 5,5 u/s; `_gomito1592` sfuma in 0,3 s | `__CPM_NO_G2271`, `__CPM_NO_G2271B` |
| 2272 / PO-2499 | cambio corsa / passo laterale / all'indietro: la clip nuova entrava a peso pieno e dall'inizio (stinco 47 gradi) | `_cambio2272`: i due passi si dividono il peso in 0,22 s, stesso punto del ciclo | `__CPM_NO_G2272` |

2268 (regola dei passi) e 2272 valgono per tutti i giocatori.

Guardiano `npm run portiere-fluido-2268` (4 scene, verde + rosso, ~3 min).

Tuffo tardivo (punto 9 del collaudo sui movimenti): sui gol da 11-19 u il portiere si muove 0,10-0,25 s dopo il calcio e al passaggio del pallone il bacino si è spostato di 0,8-1,2 u. Solo sui tiri da pochi passi (volo sotto 0,25 s) il tuffo comincia col pallone già accanto: lasciato com'è.

Non toccato: scatti del braccio dentro il tuffo e la respinta (altro giro). Rinvio e ripartenza: in nessuna scena filmata si vedono in 3D.
