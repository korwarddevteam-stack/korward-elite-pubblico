# Giri 3367-3369 (PO-3594, PO-3595, PO-3596) — controlli rossi del 3D, il compagno dopo l'abbraccio, il portiere sul cross

Solo correzioni. Nessuna probabilità cambia.

## 3368 · chi esce dall'abbraccio non corre a 15 u/s
- **Visto da**: `abbraccio-raccordo-2688` rosso su GitHub (gi78 seme 51, corsa 52260366943) e riprodotto qui in 4 film su 9.
- **Causa misurata**: finito l'abbraccio dopo il gol il punto logico del compagno ripartiva 0,4 s prima del corpo disegnato e gli stava 1,8 u avanti; il corpo lo riprendeva a 14-16 u/s. Il tetto del giro 3366 limita l'accelerazione, non la velocità.
- **Correzione** (`src/12`, blocco «ULTIMA MANO»): dopo l'abbraccio, fino a fine scena, il corpo corre al massimo a 10,5 u/s. Rosso `__CPM_NO_G3368`.
- **Dopo**: stesso caso, stesso scarto di 1,78 u, velocità massima 10,5 u/s (prima 15,6). Guardiano `abbraccio-raccordo-2688`.
- Il caso capita solo in una parte dei film a parità di seme: il guardiano giudica il verde, il rosso è misurato qui e non ha un braccio suo.

## 3369 · sul cross il portiere resta fra i pali
- **Misura** (`misura-715`, cinque cross da largo, scelta dopo 1 s di scena): il punto del motore segue il pallone di lato e alla partenza del cross il portiere stava a z da -2,2 a -5,7, col palo a 3,66: fino a due metri fuori dalla porta.
- **Correzione** (`src/12`, ciclo dei portieri): nelle scene di cross il suo punto resta entro 2,9 u dal centro. Rosso `__CPM_NO_G3369`.
- **Dopo**: da -2,1 a -3,5 (gi46 stava ancora rientrando).
- **Tuffo in ritardo sull'incornata** (gi173, due pagine su due): il punto d'arrivo del tiro si stimava dal primo fotogramma dopo la testa, col pallone avanti di pochi centimetri. Usciva z 2,24 (passava a 3,6), il tuffo diventava quello «tardi» e il portiere guardava il pallone in piedi (clip a 0,39 s). Ora si legge dalla retta dell'incornata dopo mezzo metro di volo: clip a 0,87 s, `portiere-715` cinque scene su cinque senza ripetizioni.

## 3367 · prove riparate (il gioco non cambia)
| Prova | Perché era rossa | Ora |
|---|---|---|
| portiere-702 | partite intere lente, il caso non capitava sempre | scene forzate gi2 e gi98, tre semi; due minuti invece di settanta |
| scatto-305 | sul runner il ritardo copriva metà apertura | ritardo 4 s |
| perde-palla-1594 | tempo vero: il pallone usciva per un fotogramma e tornava | passo fisso, tre semi, partenza definitiva del pallone |
| allungo-629 | piede letto in 2-3 fotogrammi, una scena sul filo | la scena non buona si rifà una volta (dichiarato), soglie invariate |
| anticipo-1598 | distanza minima fra due fotogrammi nel rosso | vale anche la strada doppia già scritta nella prova |
| portiere-715 | scelta dopo 0,4 s di orologio, portiere non ancora a posto; chiedeva 4 u in un volo di 0,64 s | scelta dopo 1 s di scena; vale anche muoversi ad almeno 2 u/s per tutto il volo; un difetto si rifà una volta (dichiarato) |
| affondo-2335 | tre partite vere, oltre 9 minuti a film su GitHub; contava una sola andatura | quattro scene forzate, due minuti; conta tutte le andature che sfumano (verde 0, rosso 72 fotogrammi) |
| deviazione-804 | due partite su tre senza deviazioni | corridoio di prova più largo e partite intere: cinque deviazioni mostrate su cinque |
| coperto-2743 | il punto scelto per la camera scendeva di poco negli ultimi tre fotogrammi, l'eroe a schermo era libero | conta che l'eroe non sia mai coperto e sia staccato; punto scelto sulla stessa linea del 50% che separa il rosso |
| legno-rete-1761 (attesa) | in nessuna delle 190 scene il tiro resta più in attesa | caso provocato dal banco uguale nei due bracci (`__CPM_PROV1762`): verde parte dopo 1,8 s, rosso mai |
| testa-419 | l'eroe attacca il cross correndo già verso la porta: il difetto del giro 419 non nasce più | il rosso tiene il corpo girato dalla sonda e prova che la misura lo vede |

## Provato e scartato
- perde-palla: accompagnare l'eroe a 2,4 u invece di 3,6: a passo fisso nessun ritardo in meno e i corpi arrivano a 0,6 u. Tolto.
