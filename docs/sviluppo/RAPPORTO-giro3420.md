# Giro 3420 · PO-3647 — Perso il pallone su una finta, l'eroe gli va dietro

- **Richiesta**: gesti e azioni dell'eroe più naturali (Antonio, 27/12, «gli highlights secondo me sono ancora migliorabili…»).
- **Difetto** (partita vera seme 493, 3° momento, «Finta e cambio di passo» persa): il difensore toglie il pallone a 0,7 s, l'eroe resta dritto o si allontana per circa mezzo secondo, poi rincorre piano.
- **Causa**: la rincorsa del giro 2322 mirava «2,2 u dietro a chi ruba»; col difensore a 0,4 u quel punto cade alle spalle dell'eroe.
- **Correzione** (`src/12`, blocco 2322, `s20`): finché il pallone è libero l'eroe va sul pallone; quando il difensore l'ha preso, l'eroe corre dietro e di fianco lungo la sua corsa. La spinta del giro 2728 che allarga il difensore dall'eroe, in questo caso, vale fino a 1,2 u e a 2,5 u/s: a 8 u/s il pallone al piede scattava a 12 u/s.
- **Misura dopo** (banco gi30, gi120 az.2, gi174 az.2; distanza media eroe-pallone 1,8-2,4 s): 1,78 / 1,94 / 1,78 u contro 3,02 / 3,30 / 3,02. Pallone a terra massimo 7,4 u/s (6,1 senza il giro). Due esecuzioni, stessi numeri. Rivista nella partita vera.
- **Guardiano**: `npm run finta-reagisce-3420` (verde + rosso `__CPM_NO_G3420`).
- **Verdi**: finta-reagisce-3420, dribbling-perso-3251, insegue-2322, dribbling-suo-3294, battuto-parte-3347, finta-resta-3298 (rosso «non giudicato» con altri controlli in parallelo, verde rifatto da solo), test:logic, mappa-unica.
- **Non girati**: gate completo, partita-vera.
- **Limite**: sul seme 493 la distanza eroe-pallone non separa i due bracci in modo stabile (la scena ha due versioni secondo il carico), per questo la prova sta al banco.
