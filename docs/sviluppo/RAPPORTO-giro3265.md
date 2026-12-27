# Giro 3265 · PO-3492 · Vinto il pallone l'eroe riparte, coi piedi per terra

**Richiesta** (Antonio, 27/12): gesti ancora più naturali negli highlights.

**Difetto** (partita vera, seme 442 hl 2, «Scivolata netta» riuscita): dato il pallone al compagno a 10 u, l'eroe si rialzava e restava fermo di spalle all'azione. Inoltre per 1,6 s dopo l'azione il corpo saliva fino a 0,30 u da terra: era il saltello col pugno del vecchio corpo procedurale (`heroPostType "fist"`), che si arma su recuperi, passaggi e finte riusciti.

**Correzione** (`src/12`, rosso `__CPM_NO_G3265`): l'eroe accompagna la ripartenza, fino a 7 u avanti e 2 u di lato, 0,4 s dopo che il pallone è a più di 5 u; il saltello non alza più il corpo 3D. Esiti e probabilità invariati.

**Misura** (0,8-2,6 s dopo la scelta): strada 0 → 6 u; quota massima 0,297 → 0 u.

**Guardiano**: `npm run scivolata-riparte-3265` (verde e rosso, ~2 min).

**Verdi**: scivolata-finita-1595, contrasto-terra-3202, recupero-dietro-3158, area-finale-3156, scivolata-1996, dopo-passaggio-3204, mappa-unica.

**Rossi non di questo giro**: recupero-viso-2783 (il braccio rosso non separa, numeri identici col 3265 spento); perde-palla-1594 è instabile (2 rossi su 3 col giro, 3 su 3 col giro spento).

**Non girati**: catena completa, partita-vera.
