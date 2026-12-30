# Giro 3889 (PO-4116): il difensore battuto non resta una statua dopo il gol

**Difetto.** Partita vera (seme 661, terza scena, «Piazzato nell'angolo basso»): allungata la gamba al momento del tiro, il difensore a 3 u dall'eroe
restava in piedi di spalle, immobile, per il volo e oltre due secondi dopo il gol, in primo piano.

**Causa.** Per gli avversari di movimento non esisteva nessuna reazione al gol: finito il gesto del contrasto (0,9 s) tornavano alla posa di riposo.

**Correzione** (src/12, accanto al giro 2141, rosso `__CPM_NO_G3889`). A gol segnato l'avversario più vicino all'eroe, entro 6 u e davanti a lui, fa il
gesto della disperazione già usato da chi spreca un'occasione. Usa il canale dei gesti dei compagni e solo quando è libero. Esito, tiro e portiere non cambiano.

**Prova.** `npm run difensore-gol-3889` (partita vera, circa 75 s, due bracci insieme): col verde mani all'altezza della testa per 1,06 s
(fino a 0,26 u sopra), col rosso mai (mano più alta 0,41 u sotto la testa).

**Prove riparate.** `salto-punto-3887` usciva «non giudicato» quasi sempre: nel verde, mentre lo scatto aspetta il nero, il pallone lontano viene
portato sul punto dalla regola del velo (1565/2372) e la sonda non lo contava. Ora lo conta; il verde gioca quattro scene, il rosso si ferma al primo scatto scoperto: circa 3 minuti invece di sette.
Quello spostamento, se sia coperto dal nero, lo giudica `velo-nero-2372`, non questa prova.

`chiusura-99`, parte RIC: usciva 0/4 e sembrava un difetto (il compagno nominato non riceveva). Sul banco lo stacco d'apertura è spento: il nominato, un
difensore, doveva attraversare mezzo campo a piedi in 1,5 s. Con lo stacco acceso, come in partita, 5/5 col verde e 3/5 col rosso, in mezzo minuto.
