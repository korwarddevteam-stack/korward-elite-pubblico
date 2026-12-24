# Giro 2031 · PO-2258 — Il portiere non va addosso a chi tira dal limite

Rosso `__CPM_NO_G2031`, guardiano `npm run tiro-addosso-2031`. Solo aspetto: esiti e probabilità invariati.

**Come è venuto fuori.** `presa-tenuta-1681` rosso su gi12 (pallone a 1,06 u dalle mani). Rosso uguale anche sulla 7.999.685: c'era già prima dei giri 2027-2030.

**Causa misurata** (gi0, gi10, gi12, tiri dal limite parati). Il portiere aspettava a 7,6-9,6 u dalla linea, l'eroe avanzava di circa 7 u col pallone e al
calcio fra pallone e portiere c'erano 0,6-1,6 u. Il pallone restava a terra davanti al portiere, che faceva la presa a mani alte, e gli saltava in mano.

**Correzione** (`src/12-three-match-view.jsx`)
- Ciclo dei portieri: negli highlight d'attacco il portiere avversario esce al massimo del 28% della distanza fra l'eroe e la porta; mentre l'eroe
  avanza per tirare resta ad almeno 5,2 u da lui, mai oltre la linea.
- Tiro parato con meno di 12 u di volo: l'apice dell'arco segue la distanza (gi12 da 2,8 a 1,4 u di quota; pallonetto gi10 da 5,6 a 2,1).

**Guardiano**: pallone ad almeno 2,3 u dal portiere al calcio; col rosso acceso almeno un tiro sotto 1,8 u. L'apice dell'arco è misurato nei filmati
di questo giro, non dal guardiano.

Non provato sul telefono.

## Dopo la prova generale
- **raccolta-1687 rosso, regressione vera del 2031.** Su un tiro parato da meno di 6 u la respinta finiva a 2,3-2,5 u dal portiere (prima circa 1,0), oltre i 2,3 u della raccolta: restava a guardarla. Causa: il ramo «deflect» tira il pallone verso un punto fisso (x 39), non lo muove la velocita' del rimbalzo. Ora su quei tiri il punto d'arrivo e' 1,6 u davanti al portiere (`_corto2031`) e la deriva di lato e' limitata. Misurato (gi10, 4 scene): pallone a 1,03-1,08 u, in mano dopo 1,40-1,45 s, 4 su 4; col rosso mai.
- **passi-portiere-1689:** col portiere piu' avanti su gi97 fa pochi passi e il braccio rosso non separava. I due bracci del guardiano girano ora con `__CPM_NO_G2031` (la misura sono i passi, non la distanza dal tiratore). Soglie invariate.
- **Ambito ristretto:** la distanza vale solo sui tiri su azione (non su piazzati, cross e colpi di testa). Uscita massima 28% (col 35% `tiro-addosso-2031` scendeva a 2,05 u sotto carico).
- **mani-riflesso-1682:** verde invariato, il braccio rosso scendeva a mediana 0,54 (soglia 0,55): stessa geometria fissata nei due bracci, soglie invariate.
- **Rossi che ci sono anche senza questi giri** (rifatti con gli interruttori spenti): `portiere-1200` (nessun fotogramma con la parata stretta, coi giri 2027-2031 spenti) e `portiere-252` (gi13: portiere mai avanzato, x 47,4, col 2031 spento).

- `portiere-223` (gi17 «Tiro a giro» sul palo, portiere fermo): intermittente anche col 2031 spento (1 corsa su 2). `portiere-265`: rientri provocati non giudicati sul banco, gia' intermittente sulla base.
- Unione con main 7.999.691: conflitto nell'arrivo del tuffo (giro 2001, la clip non salta) con la delusione del 2028. Tenuti tutti e due: la delusione rallenta la clip solo quando il raccordo del 2001 e' finito.

## Confronto con la base (24/12 sera, richiesto prima dell'unione)
Base = main 7.999.691 (478b4188), ramo = 0b3c87fe, un controllo alla volta.
- `disappunto-1590`: identico nei due casi. Braccio verde a posto; braccio rosso con 2 fotogrammi di mani sulla mazza (attesi almeno 3): il guardiano non separa gia' sulla base.
- `portiere-265`: rosso nei due casi (base 6 difetti su 7, ramo 3 su 7). «In corsa al calcio» sul palo c'e' anche sulla base (4,46-4,57 u/s; ramo 4,91-4,95).
- Solo sul ramo: un rientro provocato a 1,18 u di lato (limite 1). La sonda manda il portiere a x 87, il tetto d'uscita del 2031 non ce lo lascia arrivare,
  quindi corre parallelo alla porta e la stessa frenata (1,78 u; base 1,59-2,03) conta come scarto di lato. Nei soli rientri provocati la sonda
  spegne ora il 2031 in tutti e due i bracci; soglie invariate: 7 rientri giudicati su 7, scarto massimo 0,77. Il codice di gioco non cambia.
