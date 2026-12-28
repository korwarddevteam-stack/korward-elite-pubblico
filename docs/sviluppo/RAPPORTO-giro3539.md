# Giro 3539 (PO-3766): chi rincorre resta un passo dietro, non dentro il corpo di chi scappa

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali» e «la preparazione dei gesti in generale».

**Difetto misurato** (partite vere, semi 515 hl 2 e 512 hl 1, «Anticipa sul primo controllo» persa). La scritta diceva «Saltato secco» ma l'eroe raggiungeva subito l'avversario e per quasi un secondo gli correva dentro, a 0,2-0,6 u, col pallone fra i suoi piedi. Due o tre compagni che rientravano attraversavano il corpo di chi aveva il pallone (0,1-0,4 u).

**Causa.** L'eroe rincorreva a 9-10 u/s puntando il pallone, l'altro andava a 6-8. Chi porta via il pallone non sta nella separazione fra i corpi.

**Correzione** (src/12). Staccati i due corpi, l'eroe vicino punta 1,5 u dietro all'avversario, dal lato in cui si trova, alla sua velocità. Gli altri corpi gli girano al largo. Se l'avversario svolta, l'eroe si ferma invece di tornare sui propri passi. Rosso `__CPM_NO_G3539`. Esito, durata e probabilità non cambiano.

**Misura dopo.** Fra eroe e avversario mai sotto 1,1-1,2 u durante la rincorsa (rosso 0,6 nella finestra giudicata, fino a 0,2 fuori); altri corpi mai sotto 1,7 u nel seme 515.

**Guardiano** `npm run rincorsa-corpo-3539` (verde e rosso, circa 45 s).

**Verdi:** rincorsa-corpo-3539, rincorsa-2638, battuto-parte-3347, perso-subito-3422, inseguimento-1495, duello-perso-1593, vincitore-2112, dribbling-perso-3251, contrasto-perso-2761, finta-reagisce-3420, ladro-scappa-3483, test:logic, mappa-unica. Presa-998: solo il braccio verde. Vincitore-2112 è stato giocato prima dell'ultimo ritocco sul punto di arresto.

**Rosso già prima:** lato-1692 (3,9-4,4 di lato contro 5, uguale col giro spento).

**Non girati:** gate completo, partita-vera.
