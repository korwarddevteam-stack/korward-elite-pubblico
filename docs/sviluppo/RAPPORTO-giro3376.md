# Giro 3376 (PO-3603): il pallone alto scende, non piomba

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili» e «la preparazione dei gesti in generale».

**Difetto misurato** (partite vere, semi 477 hl 4 e 478 hl 5; visto anche ai semi 470 hl 5 e 472 hl 6). Nelle giocate di piede su pallone alto, appena il giocatore sceglie, il pallone passava da 4-5 u di quota a terra in 0,13-0,17 s, fino a 1,6 u in un fotogramma.

**Causa.** La discesa del giro 3292, quando la giocata parte subito, scorreva a velocità 5 volte quella vera.

**Correzione** (src/12, solo il fotogramma disegnato): la discesa usa il tempo che manca al primo calcio dell'eroe, tra 1,9 e 5 volte la velocità vera. Se il pallone della logica è già partito vale la regola di prima. Durate, esiti e logica invariati. Rosso `__CPM_NO_G3376`.

**Misura dopo.** 0,33 e 0,36 s, con la caduta che accelera; il primo calcio trova il pallone a terra.

**Guardiano** `npm run pallone-scende-3376` (due semi, verde e rosso, ~2 min).

**Verdi:** pallone-scende-3376, pallone-testa-3292, volee-cade-2539, passaggio-piedi-3253, controllo-67, cross-corsa-3203, test:logic, mappa-unica.

**Non girati:** gate completo, partita-vera.
