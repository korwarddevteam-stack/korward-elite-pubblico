# Giro 2780: cross oltre il secondo palo, si vedono chi colpisce e la porta

Voce nuova (PO-3007): sul cross che arriva oltre il secondo palo la camera sta dietro il compagno che colpisce, verso la porta.

- **Sintomo** (partita vera, seme 252, secondo highlight, «Cross sul secondo palo», colpo fuori): per tutta la conclusione si vedevano il compagno e i cartelloni, la porta mai.
- **Causa**: lo stacco sull'area (1281) guarda dalla parte dell'eroe; oltre il secondo palo quello sguardo passa davanti ai pali.
- **Correzione** (src/12, blocco 1281): punto di caduta oltre 5 u dal centro e dal lato opposto all'eroe → camera dietro quel punto, verso la porta, nello stesso stacco nero di prima; se il colpo non entra l'ottica si apre quanto serve per tenere insieme compagno e porta.
- **Guardiano**: `npm run secondo-palo-2780` (insieme 100%, rosso 8%); rosso `__CPM_NO_G2780`.
- **Prove aggiornate**: tiro-compagno-2721 (il rosso spegne anche il 2780); testa-fuori-2274 (la punizione del seme 91 dalla 722 non mostra piu' il difetto nemmeno col rosso: vale solo per il verde).
- Rifatti e verdi: cross-area-1281, cross-vicino-1808, respinta-lunga-2275, scatto-cross-2133, porta-cross-2744, mappa-unica. Non provato: gol del compagno da questa camera in partita vera. Non girato: gate completo.
