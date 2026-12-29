# Giro 3630 · PO-3857 — Dopo un tiro murato l'eroe va sul pallone

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali».

**Difetto.** Partita vera, seme 542 hl 4 («Tiro a giro» murato): il pallone si ferma a 2 u dall'eroe e lui, finito il calcio, scatta a 5 u/s dalla parte opposta, verso la porta, poi si ferma con le mani sui fianchi. Stessa cosa al banco, gi19 azione 2: a fine scena 10,7 u dal pallone.

**Causa.** Finito il gesto il corpo torna al punto di gioco dell'eroe, più avanti; la rincorsa del giro 2322/3420 valeva solo per il dribbling perso.

**Correzione** (`src/12`, blocco `_ins2322`, rosso `__CPM_NO_G3630`). Vale anche per tiro e colpo di testa con esito «murato», a volo finito e pallone entro 6 u: l'eroe si avvicina, il difensore lo raccoglie per primo e lui gli corre dietro. Esito e durata non cambiano.

**Misura dopo.** Seme 542 hl 4: distanza dal pallone a fine scena 1,65 u (prima 5,87); gi19: 1,1 u (prima 10,7).

**Guardiano.** `npm run murato-pallone-3630` (~1 min, verde + rosso).

**Verdi.** muro-tocca-1863, testa-murata-2933, murato-corpo-1855, barriera-respinge-2955, finta-reagisce-3420, ladro-scappa-3483, tiro-perso-3122, murale-pronto-3257, mappa-unica, test:logic.

**Adeguato.** compagno-cross-3582: il solo braccio rosso balla (0,13 e 0,79 s fra due giri uguali), ora si ripete una volta; soglie e verde invariati.

**Rosso già prima.** muro-1596: rosso anche col giro spento (gi0, strada del difensore 9,9 u contro 8).

**Non girati.** Gate completo, partita-vera, career-critical.
