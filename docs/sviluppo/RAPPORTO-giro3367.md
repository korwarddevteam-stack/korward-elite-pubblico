# Giri 3367-3368 (PO-3594, PO-3595) — controlli rossi del 3D in partita e il compagno che rincorre dopo l'abbraccio

Solo correzioni. Nessuna probabilità cambia.

## 3368 · chi esce dall'abbraccio non corre a 15 u/s
- **Visto da**: `abbraccio-raccordo-2688` rosso su GitHub (gi78 seme 51, corsa 52260366943) e riprodotto qui in 4 film su 9.
- **Causa misurata**: finito l'abbraccio dopo il gol il punto logico del compagno ripartiva 0,4 s prima del corpo disegnato e gli stava 1,8 u avanti; il corpo lo riprendeva a 14-16 u/s. Il tetto del giro 3366 limita l'accelerazione, non la velocità.
- **Correzione** (`src/12`, blocco «ULTIMA MANO»): dopo l'abbraccio, fino a fine scena, il corpo corre al massimo a 10,5 u/s. Rosso `__CPM_NO_G3368`.
- **Dopo**: stesso caso, stesso scarto di 1,78 u, velocità massima 10,5 u/s (prima 15,6). Guardiano `abbraccio-raccordo-2688`.
- Il caso capita solo in una parte dei film a parità di seme: il guardiano giudica il verde, il rosso è misurato qui e non ha un braccio suo.

## 3367 · prove riparate (il gioco non cambia)
| Prova | Perché era rossa | Ora |
|---|---|---|
| portiere-702 | partite intere lente, il caso non capitava sempre | scene forzate gi2 e gi98, tre semi; due minuti invece di settanta |
| scatto-305 | sul runner il ritardo copriva metà apertura | ritardo 4 s |
| perde-palla-1594 | tempo vero: il pallone usciva per un fotogramma e tornava | passo fisso, tre semi, partenza definitiva del pallone |
| allungo-629 | piede letto in 2-3 fotogrammi, una scena sul filo | la scena non buona si rifà una volta (dichiarato), soglie invariate |
| anticipo-1598 | distanza minima fra due fotogrammi nel rosso | vale anche la strada doppia già scritta nella prova |
| portiere-715 | scelta dopo 0,4 s di orologio, portiere non ancora a posto | scelta dopo 1 s di scena |
| testa-419 | l'eroe attacca il cross correndo già verso la porta: il difetto del giro 419 non nasce più | il rosso tiene il corpo girato dalla sonda e prova che la misura lo vede |

## Provato e scartato
- perde-palla: accompagnare l'eroe a 2,4 u invece di 3,6: a passo fisso nessun ritardo in meno e i corpi arrivano a 0,6 u. Tolto.
