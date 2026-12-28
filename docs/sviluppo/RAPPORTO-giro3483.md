# Giro 3483 · PO-3710 — finta persa: chi ruba il pallone scappa, l'eroe lo insegue

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili».

**Difetto** (partita vera, seme 500 momento 5, «Finta e cambio di passo» persa): l'avversario se ne andava a 3,4 u/s, a passeggio, e l'eroe restava quasi fermo per circa un secondo.

**Causa**: chi raccoglie il pallone puntava un posto solo 3 u avanti e rallentava per arrivarci (src/12, raccoglitore 1263/1598). L'eroe (3420) seguiva la sua velocità di quel momento, quindi partiva in ritardo.

**Correzione** (solo dribbling perso): punta 7 u avanti e corre fino a 14 u invece di 8, mai oltre 7,5 u/s, spinte degli altri corpi comprese; l'eroe punta dove l'altro sarà fra mezzo secondo. Esito, durata e probabilità non cambiano.

**Misura dopo**: banco, fra 1,7 e 2,9 s, pallone da 2,5-2,9 a 4,6-5,9 u/s, eroe da 2,1-2,9 a 4,4-5,8, distanza da 2,2-2,5 a 1,7-1,9 u. Rivista con la camera vera: entrambi restano nel quadro.

**Guardiano**: `npm run ladro-scappa-3483`, rosso `__CPM_NO_G3483`. `finta-reagisce-3420` gira col 3483 spento.

**Verdi**: ladro-scappa-3483, dribbling-perso-3251, finta-reagisce-3420, insegue-2322, raccoglitore-1263, anticipo-1598, mappa-unica, test:logic.

**Non girati**: gate completo, partita-vera.
