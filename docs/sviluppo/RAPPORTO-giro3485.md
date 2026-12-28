# Giro 3485 · PO-3712 — «Finta e tiro», finita la finta l'eroe riparte a passi

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «la preparazione dei gesti in generale».

**Difetto** (partita vera, seme 505, momenti 4 e 7): data la spinta della finta di corpo, fino al tiro (circa 0,4 s) l'eroe si spostava a 3-4,5 u/s in piedi e con le gambe unite, scivolando accanto al pallone.

**Causa**: l'ultimo terzo della clip della finta è quasi una posa ferma, e la clip restava addosso fino in fondo e poi sfumava piano.

**Correzione** (src/12, `_via3485`): passato il 70% della clip (finta, rientro, sterzata) e col corpo oltre 1,5 u/s, la posa si scioglie in fretta e le gambe tornano al passo di corsa. Una volta per scena. Da fermo non cambia nulla.

**Misura dopo** (prima → dopo): strada percorsa con la posa addosso 0,40-0,47 → 0,12-0,13 u; tempo a piedi uniti mentre corre 0,20-0,26 → 0,07-0,13 s. La finta si vede come prima (peso 0,99) e il tiro parte allo stesso istante (1,16 s).

**Limite**: rientro e sterzata seguono la stessa regola ma non li ho misurati in partita vera.

**Guardiano**: `npm run finta-passi-3485`, rosso `__CPM_NO_G3485`.

**Verdi**: finta-passi-3485, finta-reagisce-3420, finte-ferme-3375, dribbling-suo-3294, tocchi-corsa-3200, doppio-piede-3349, dribbling-perso-3251, finta-resta-3298, test:logic, mappa-unica.

**Non girati**: gate completo, partita-vera.
