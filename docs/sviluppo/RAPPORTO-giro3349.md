# Giro 3349 · PO-3576 — Nel doppio passo il piede gira davvero sopra il pallone

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili […] possono diventare ancora più naturali» e «la preparazione dei gesti in generale».

**Difetto** (partita vera, seme 476 az. 5, «Doppio passo e cross»): il doppio passo sembrava una corsa sul posto. Il gesto nasceva sopra la clip di conduzione: mentre una gamba girava, l'altra era piegata dietro,
a 0,3-0,6 u da terra. Il piede arrivava a 0,40 u davanti al corpo, il pallone sta a 0,72. In più i primi 0,3 s (l'uomo che arriva) erano fermi in piedi e i due giri stavano in 0,55 s.

**Correzione** (`src/12`): tabella nuova `CHIAVI3349` sopra il corpo fermo (`_fermo582`) riportato a terra (`_terra582`). Un piede resta piantato, l'altro passa dentro, davanti e fuori dal pallone col busto che finta, poi l'altra gamba, poi la spinta.
Dura 0,70 s; mentre l'uomo arriva l'eroe si abbassa già sulle gambe. L'eroe parte nello stesso momento di prima: l'azione non si allunga. Destro e mancino.

**Correzione dopo il primo commit** (86ee95e7 da solo NON va unito): il gesto nuovo entrava anche in «Doppio passo e tiro», dove l'eroe corre a 6-8 u/s, e il piede piantato avrebbe scivolato. Ora vale solo se il tratto di finta
non sposta l'eroe (`_fm3349`, `_gFermo3349`); in corsa resta il gesto di prima. Misurato al banco: gi26, gi21, gi94 az. 0 (in corsa) clip vecchia; gi94 az. 1 (da fermo) clip nuova, piedi mai tutti e due per aria.

**Misura** (stessa azione, quanto arriva avanti un piede mentre l'altro è a terra): sinistro 0 → 0,58 u, destro 0,14 → 0,62 u (alla caviglia; la punta va oltre).

**Guardiano**: `npm run doppio-piede-3349` (verde + rosso `__CPM_NO_G3349`, ~1 min).

**Verdi**: doppio-piede-3349, doppio-572, doppio-gesto-148, finta-gambe-2317, finta-resta-3298, test:logic, mappa-unica.

**Rossi non di questo giro**: finta-persa-2720 (non giudicato in tutti e due i bracci anche con l'HTML del commit precedente); finta-257 (il braccio rosso non separa: usa la clip `finta`, non toccata qui; non rifatto sulla base).

**Non girati**: gate completo, partita-vera, dribbling-226 (lungo), save-compat.
