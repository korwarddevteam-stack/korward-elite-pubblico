# Giro 2932 · PO-3159 — La punizione rasoterra che prende il palo corre a terra

**Richiesta (Antonio, 25/12):** «rendere più naturali le conclusioni».

**Sintomo.** Partita col seme 883, quarta azione, «Tiro rasoterra» su punizione con esito palo: il pallone passava a quota 1,5 a 0,2 u da un uomo della barriera, cioè attraverso la testa.

**Causa.** Il giro 1624 (tiro fuori) e il 2190 (gol e parata) tengono bassa la punizione rasoterra; il palo era rimasto fuori da entrambe le regole.

**Correzione (src/12, rosso `__CPM_NO_G2932`).** La regola del 2190 vale anche per il palo. Esito, lato e portiere non cambiano.

**Misura.** Quota massima in volo da 1,88 a 0,24 u, stesso palo colpito. Provate anche le altre punizioni (gi 13, 78, 81, tre azioni, quattro esiti, 36 casi): il pallone non passa
mai a meno di 0,34 u da un corpo della barriera; in 4 casi non ci sono corpi entro 3 u nel tratto misurato.

**Guardiano:** `npm run raso-palo-2932` (verde e rosso, circa 45 s).

**Nota di versione:** La punizione rasoterra che prende il palo passa davvero a terra, sotto la barriera.
