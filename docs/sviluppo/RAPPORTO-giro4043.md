# Giro 4043 · PO-4270 — L'avversario ha una faccia sola
**Origine:** seguito della pre-partita nuova (giro 4037): nelle formazioni l'avversario aveva un volto diverso da quello del campo e della pre-partita.

**Causa misurata:** `voltoId23` divide i volti in due metà, «giocatore» e «avversario». Le formazioni chiedevano la seconda, il campo 3D (`_aspetto240`) e la pre-partita la prima: 11 avversari su 11 con due facce (Inoue 842 e 162).

**Correzione:** `Figurina` (src/01) accetta `volto4043`, il gruppo da cui viene il volto; le nove figurine di `FormationView` (src/13) chiedono «giocatore». Colori e scritte dell'avversario restano i suoi. Campo, compagni ed eroe non cambiano. Rosso `__CPM_NO_G4043`.

**Guardiano `volti-4043`:** Nazionale in casa e club in trasferta, corpi 3D accesi. Legge la foto del volto grande, la foto di ogni figurina e il numero della testa montata sul corpo. Verde: 22 nomi su 22 con un volto solo, in entrambe. Rosso: 11 avversari con due volti; in campo i volti sono gli stessi dei due bracci.

**Verdi:** volti-4043, formazioni-3837, formazioni-339, prepartita-4037, design-system, test:logic, mappa-unica. **Non girati:** gate completo, sentinelle, treno grande.

**Limite:** due giocatori della stessa partita possono avere lo stesso volto, come già succede in campo; ora nelle formazioni può capitare anche fra le due squadre. La nazionalità continua a non contare (lavoro a parte).
