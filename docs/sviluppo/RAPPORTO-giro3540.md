# Giro 3540 (PO-3767): vinta la chiusura, il battuto non corre addosso al compagno che ha preso il pallone

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili […] possono diventare ancora più naturali» e «la preparazione dei gesti in generale».

**Difetto misurato** (partita vera, seme 516 hl 1, «Chiusura immediata» riuscita). Da 2 a 3 s dalla scelta l'avversario battuto stava dentro il corpo del compagno col pallone (0,3-0,6 u) e lo copriva alla camera: sotto «Muro invalicabile» si vedevano due corpi incastrati.

**Causa.** Il battuto rincorreva il pallone fino a 1,5 u anche quando era già al piede del compagno, che gli correva incontro. Chi porta il pallone non sta nella separazione fra i corpi.

**Correzione** (src/12). Se il pallone l'ha già preso un compagno, il battuto si ferma a 3,2 u. Chi incrocia il portatore gli gira al largo (regola del 3539 estesa agli interventi riusciti) e nessun corpo resta sotto 1,15 u. Rosso `__CPM_NO_G3540`. Esito, durata e probabilità non cambiano.

**Misura dopo.** Distanza minima fra il compagno col pallone e gli altri corpi: 0,96-1,09 u in cinque prove (rosso 0,62).

**Guardiano** `npm run battuto-largo-3540` (verde e rosso, circa 45 s).

**Verdi:** battuto-largo-3540, rincorsa-corpo-3539, rincorsa-2638, battuto-parte-3347, anticipo-riparte-3293, vinto-quadro-3421, scivolata-riparte-3265, dribbling-perso-3251, recupero-dietro-3158 (il braccio rosso non ha separato una volta sotto carico, poi verde due volte su due da solo), test:logic, mappa-unica. Prima dell'ultimo ritocco: padrone-visibile-3487, spazzato-riparte-3400, vinto-corre-3348.

**Non girati:** gate completo, partita-vera, perde-palla-1594 (instabile da prima).
