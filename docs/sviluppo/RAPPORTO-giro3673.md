# Giro 3673 · PO-3900 — duello perso, chi ruba il pallone scappa fino in fondo e l'eroe lo rincorre davvero

**Richiesta** (Antonio, 27/12): «la preparazione dei gesti in generale», gesti piu' naturali negli highlights.

**Difetto 1** (partita vera, seme 591 hl 4, «Resisti alla carica» persa): chi ruba il pallone corre 14 u, poi a 2,5 s si pianta di colpo col pallone al piede; l'eroe, fermo a 12 u, resta in piedi dietro di lui per piu' di un secondo.

**Difetto 2** (banco gi30, gi120, gi174; finta persa): in una parte dei giri l'eroe resta piantato sul posto da 1,0 a 2,4 s dopo aver perso il pallone, poi parte. Gia' presente sul ramo prima di questo giro.

**Causa.** 1: limiti di corsa del raccoglitore 1263 (14 u / 3,5 s) e della rincorsa 2322 (12 u). 2: la regola del giro 3600 («dopo un errore l'eroe si ferma dov'e'») scattava anche mentre l'eroe rincorreva, secondo dove si trovava quando perdeva il pallone.

**Correzione** (`src/12-three-match-view.jsx`, rosso `__CPM_NO_G3673`): raccoglitore fino a 26 u / 6 s, vicino alla linea laterale piega lungo la linea; rincorsa fino a 24 u; dopo i primi 9 u, raggiunto l'avversario, l'eroe gli corre spalla a spalla invece di superarlo; la regola 3600 non vale mentre rincorre.

**Misura.** Seme 591 hl 4, tratto finale: ladro 4,7 u e eroe 5,7 u di strada (prima 0 e 0,8), distanza minima fra i corpi 1,33 u. Finta persa: eroe 6,1-7 u/s a 2,1-2,2 u dal pallone (prima 2,8-3,4 u/s a 3,8-4 u quando si piantava).

**Guardiano**: `ladro-continua-3673` (verde + rosso, ~1 min).

**Verdi**: ladro-continua-3673, ladro-scappa-3483 (rosso prima di questo giro), testa-insegue-3631, errore-spalle-3600, murata-raccolta-3671, murato-guarda-3646, murato-pallone-3630, ladro-pronto-3579, perso-subito-3422, battuto-parte-3347, dribbling-perso-3251, respinta-1686, rincorsa-corpo-3539, anticipo-1598, difesa-343, mappa-unica, test:logic. Instabile: finta-reagisce-3420 (9,4 u/s a macchina carica, verde al secondo giro; gia' instabile prima).

**Non girati**: raccolta-1496 (oltre 3 minuti, interrotta), gate completo, partita-vera, career-critical (li gira il treno), dribbling-226, piede-598.
