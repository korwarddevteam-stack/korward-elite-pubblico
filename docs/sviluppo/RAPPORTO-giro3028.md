# Giro 3028 · PO-3255 · Il cross sbagliato vola oltre tutti ed esce

**Nota di versione:** il cross sbagliato ora passa sopra le teste ed esce sul fondo, senza più spegnersi davanti alla porta; la punizione messa in area viaggia alla velocità di un cross vero.

**Richiesta (Antonio, 25/12):** «rendere più naturali le conclusioni.»
**Difetto (caccia-2543, seme 930, azione 5).** «Cross troppo lungo: esce sul fondo», ma il pallone cadeva in mezzo all'area, si spegneva da 21 a 2,5 u/s a un metro e mezzo dalla porta col portiere fermo, poi scivolava di lato da solo.
**Causa (src/12).** Il cross fuori usava il bersaglio del cross riuscito; a volo finito il pallone veniva accompagnato fuori da un assestamento.
**Correzione.** Bersaglio oltre il secondo palo e oltre la linea, quota sopra le teste, corsa oltre il fondo come nel tiro fuori (giro 1165). La punizione messa in area ha un tetto di 25 u/s di media (prima fino a 42). Rosso `__CPM_NO_G3028`.
**Dopo:** gi16, gi91, gi102, gi14 e la partita vera: volo a 12-22 u/s, quota 2,7-5,6, uscita a 5-9 u dal centro della porta.
**Guardiano** `npm run cross-lungo-3028` (verde e rosso, circa 50 s).
**Esiti e probabilità non cambiano.** Il volo dura circa mezzo secondo in più.
**Video:** `giri/giro3028/prima-dopo.mp4`.
