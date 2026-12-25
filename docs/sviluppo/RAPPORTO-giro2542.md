# Giro 2542 · PO-2769 · Chi sceglie il tiro, tira

**Nota di versione:** quando scegli il tiro col pallone tra i piedi, l'eroe tira da dov'è: niente più scambio con un compagno lontano e fuori quadro.

- **Segnalazione:** `tiro-346` rosso (la vecchia nota di Antonio: «c'è uno scambio con un compagno di squadra invisibile»).
- **Misura:** «Ricevi fra le linee», «Tiro da fuori», tre punti di partenza: il pallone tornava indietro di 16-29 u verso un compagno a 25-37 u, poi rientrava, e il tiro partiva da x 37 invece che da dove si era scelto.
- **Causa:** la costruzione del tiro (schema EDGE_SHOT) passa da un compagno d'appoggio; il corpo assegnato è il più vicino, che può essere lontanissimo.
- **Correzione** (`src/12`, rosso `__CPM_NO_G2542`): se l'uomo dello scambio è oltre 12 u, lo scambio non si gioca. L'uno-due scelto dal giocatore resta. Esiti invariati, azioni più corte.
- **Dopo:** indietro 5-6 u in tutte e tre.
- **Guardiano:** `npm run tiro-diretto-2542` (rosso 3 su 3).
- **Controlli riparati:** `misura-346` (usato da `tiro-346`) sceglieva prima che il pallone fosse in scena; `passaggio-795` leggeva come passaggi due azioni che dal giro 2132 sono tiri.
