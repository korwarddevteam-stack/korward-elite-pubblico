# Giro 3674 · PO-3901 — filtrante troppo lungo: chi prende il pallone gira intorno all'eroe

**Richiesta** (Antonio, 27/12): «la preparazione dei gesti in generale», gesti piu' naturali negli highlights.

**Difetto** (partita vera, seme 593 hl 7, «Filtrante per SPENCER» sbagliato): l'avversario che raccoglie il pallone passa attraverso il corpo dell'eroe (0,2 u fra i corpi). La scritta diceva «Palla troppo lunga, finisce fuori» mentre il pallone resta in campo, ai piedi loro.

**Causa.** Due guide sullo stesso corpo: il raccoglitore 1263 gira intorno all'eroe (giro 1598), ma il blocco della conduzione (PO-143, `_con93`) scriveva dopo di lui la posizione su una retta fissa verso la nostra porta, a 5 u/s.

**Correzione.** `src/12-three-match-view.jsx` (rosso `__CPM_NO_G3674`): sul passaggio troppo lungo, se c'e' un raccoglitore, guida solo lui. `src/05-cronaca-stadi-formazioni.jsx`: la frase diventa «Palla troppo lunga, la prendono loro.»

**Misura.** Distanza minima eroe-avversario col pallone: 1,89 u (prima 0,35 u). Banco gi140, passaggio troppo lungo: corse identiche nei due bracci.

**Guardiano**: `filtrante-gira-3674` (verde + rosso, ~1 min).

**Verdi**: filtrante-gira-3674, anticipo-1598, gamba-passaggio-3295, ladro-continua-3673, finta-reagisce-3420, intorno-portiere-2725 (da solo; in parallelo il braccio rosso balla), raccoglitore-1263, filtrante-415, passaggio-lungo-3168, passaggio-795, mappa-unica, test:logic.

**Rossi gia' prima**: conduci-93 (tempo reale, rosso anche sulla versione precedente), intercetto-2430 (prova del rosso). **Instabile**: filtrante-intercetto (2 verdi su 4, uno dei quali sulla versione precedente): giudica solo esiti `intercepted` e `offside`, che questa correzione non tocca (vale solo per `overhit`).

**Non girati**: gate completo, partita-vera, career-critical (li gira il treno).
