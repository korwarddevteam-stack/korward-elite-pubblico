# Giro 3633 · PO-3860 — la sterzata porta via il pallone

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «la preparazione dei gesti in generale».

**Difetto** (partita vera, seme 554 momento 7, «Sterzata esterna e cross» riuscita): l'eroe girava su sé stesso per circa mezzo secondo accanto a un pallone immobile e ripartiva solo a 0,95 s dalla scelta.

**Causa**: il tratto di finta messo prima della giocata non aveva spostamento, giusto per una finta di corpo ma non per una sterzata o un rientro, che sono un tocco al pallone.

**Correzione** (src/11, src/12): con sterzata o rientro l'eroe fa già durante la finta i primi 2,6 u della corsa che segue, col pallone al piede. Prima, mentre l'avversario arriva, si gira sul pallone. Strada e durata totali, esiti e probabilità non cambiano. Le finte di corpo, il doppio passo, il velo e le altre restano com'erano.

**Misura** (prima → dopo, fra 0,35 e 1,0 s): strada del pallone 0,1 → 3,1 u; strada dell'eroe 0,1 → 2,0 u. Rivisto con la camera vera.

**Guardiano**: `npm run sterzata-pallone-3633`, rosso `__CPM_NO_G3633`.

**Verdi**: sterzata-pallone-3633, sterzata-570, rientro-575, finta-gambe-2317, finta-pallone-3486, finta-passi-3485, finte-ferme-3375, finta-resta-3298, doppio-piede-3349, ladro-scappa-3483, porta-cross-2744, dribbling-perso-3251, test:logic, mappa-unica.

**Adeguato**: provini-570.mjs (banco di sterzata-570) cercava la funzione col nome di prima del giro 3320 e non partiva.

**Rossi già prima** (uguali con questo giro spento): cross-corsa-3203 su gi165 azione 1 (eroe quasi fermo 0,6 s, il rosso non separa); dribbling-suo-3294 (il braccio rosso non separa).

**Non girati**: gate completo, partita-vera, dribbling-226.
