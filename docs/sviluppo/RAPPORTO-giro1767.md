# Giro 1767 · PO-1994: nella serie dei rigori chi tira calcia davvero

**Nota di versione.** Rigori: chi tira prende una rincorsa vera e colpisce il pallone col piede; il pallone sta a terra sul dischetto con la sua ombra.

**Misura** (serie finale e rigore del compagno, orologio di scena, 384x758):
- nessuna scena chiedeva il gesto del calcio: il pallone partiva da solo mentre il rigorista correva sul posto;
- pallone fermo a quota 0,35 (terra 0,22), ombra a 0,54 u dal pallone (la muoveva il fotogramma prima);
- rincorsa di 2,0 u, un passo;
- punizione del compagno: piede a 0,53 u di lato dal pallone e un secondo calcio a vuoto subito dopo.

**Correzione** (`src/12`): rincorsa di 3 u con accelerazione, da 0,28 a 0,85 s; clip `kick` avviata 0,29 s prima della partenza e chiesta una volta sola;
pallone a 0,22; ombra riscritta dopo che la scena ha posato il pallone; sulla punizione il corpo arriva dietro al pallone. Il calcio resta a 0,85 s:
tempi del tabellino, esiti e probabilità invariati.

**Guardiano.** `npm run calcio-serie-1767`. Verde: piede a 0,06-0,13 u dal pallone, 0,04-0,07 s prima della partenza, un calcio solo. Rosso `__CPM_NO_G1767`.
`lotteria-191`: la finestra «fermo prima della rincorsa» segue il nuovo inizio (0,28 s, era 0,55); soglia dell'angolo invariata a 15 gradi.

**Piede.** Col sinistro il corpo si sposta di 0,45 u di lato durante la rincorsa (rigore), col destro di 0,35 u (punizione): senza, il piede passava
a 0,45-0,60 u dal pallone. Anche l'eroe calcia nella serie, e a ogni suo tiro (la chiave del gesto porta il rigore, prima il secondo calcio risultava già speso).

**Aperto.** Una corsa su circa 20 ha dato il piede a 0,45 u dal pallone sul primo rigore (compagno mancino), con altri controlli in parallelo. Provato: tutti mancini
(0,06-0,13 u), prima scena senza attesa dei corpi (6 corse, 0,05-0,06 u). Non riprodotto, causa non trovata.
