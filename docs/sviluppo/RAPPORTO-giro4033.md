# Giro 4033 · PO-4260 — il pullman pronto anche per chi arriva dopo

**Segnalazione:** pronta-3464 rosso in locale sul pullman, 18,8 s contro 1,5.

**I 18,8 s erano della prova.** Otto controlli insieme sulla stessa macchina: la sonda toccava dopo 20 s fissi e la scena non era ancora montata (`pronta: null`). Da sola la 837 passa (0,56 e 0,60 s).

**Sotto c'era un difetto vero, piccolo.** La scena nascosta si dichiarava pronta e non guardava più niente. Il volto dell'autista e i materiali copiati dalla passata anti-sfarfallio (4 e 10 s) arrivavano dopo e si preparavano al primo disegno, dopo il tocco: 3-9 programmi. Si vede dalla 828 (0,93 e 1,85 s), non sulla 821 (0,27-0,32) né sulla 824 (0,42).

| tocco → pullman che si muove | senza (rosso) | con |
|---|---|---|
| macchina libera, CPU x2 | 0,67 · 0,81 · 0,84 · 1,69 | 0,28 · 0,30 · 0,30 · 0,36 · 0,42 |
| CPU x6 (837 / con) | 0,75 · 1,26 · 1,35 · 2,09 | 0,67 |
| 16 processi che occupano la macchina (837 / con) | 1,55 · 2,02 | 0,33 · 0,39 |
| aereo | — | 0,27 · 0,30 |

**Correzione (src/16):** `_resto3464`: finché nessuno apre la scena, ogni mezzo secondo si cerca chi è nuovo o ha cambiato materiale e solo lui rifà la resa di prova, a fette. Vale per pullman e aereo (al massimo 12 riprese). Rosso `__CPM_NO_G4033`.

**Prova (pronta-3464):** aspetta che la scena sia pronta e il volto dell'autista arrivato, poi 8 s; tetto 1,5 s invariato. Nuovo controllo E: al massimo un materiale preparato dopo il tocco (è un conto, non dipende dal carico). `npm run pronta-3464:rosso` deve cadere su E.

**Verdi:** pronta-3464 (pullman 4 volte di cui 2 a macchina affollata, aereo) e i suoi due rossi, pullman-1020, pullman-1180, aereo-1348, pullman-pulizia-3660, pronta-3466, pronta-3499, design-system, mappa-unica, check-src.

**Resta:** chi tocca prima che la scena sia pronta aspetta come prima (circa 3 s dopo 2 s di pre-partita, uguale sulla 821 e sulla 837). Non girata la catena completa.
