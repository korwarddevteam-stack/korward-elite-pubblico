# Giro 1390 · PO-1617 — la cronaca racconta le ammonizioni

Richiesta (coordinatore 22/12): «la cronaca racconta le ammonizioni che il tabellino conta (minuto e giocatore coerenti,
senza riempire la cronaca di righe)». La voce l'aveva trovata il giro 1354: in 4 partite vere il tabellino contava
da 1 a 4 gialli per squadra e la cronaca non ne raccontava nessuno, perché l'evento `ammonizione` del motore non aveva
una riga nel narratore (`narra870`, src/15).

## Cosa cambia (src/15, narratore)
- Il cartellino non fa una riga sua. Si attacca alla riga del fallo dello stesso minuto:
  «🟡 Nunes (POL) stende Pecoraro (GRA): punizione per Selezione Granata. 🟨 Giallo per Nunes (POL).»
- Un fallo che porta un giallo vince il respiro della costruzione e i fatti minori. La sua priorità è 8,5: sotto rigore
  e gol, sopra il tiro.
- Il giallo «del reparto» (giro 310, decisione PO: il primo giallo dell'eroe va spesso al compagno più vicino) si
  attacca al fallo della sua squadra. La riga nomina come autore del fallo chi prende il cartellino, così fallo e
  giallo non nominano due persone diverse.
- Senza un fallo nello stesso battito il cartellino esce da solo: «🟨 Ammonito X.» / «🟥 Espulso X: … in dieci.»
- Espulsione: «🟥 Secondo giallo per» oppure «🟥 Rosso diretto per», secondo il motivo dato dal motore.
- Rosso: `__CPM_NO_G1390`. Testimone test-only `__CPM_C1390` (cartellini visti dal narratore).

## Misura (4 partite vere, sonda misura-cronaca-1354)
- 15 gialli su 16 raccontati nel loro minuto e col cognome giusto, tutti sulla riga del fallo.
- Il numero di righe per partita è invariato (110, 117, 118, 109).
- Totali per squadra uguali al tabellino in 3 partite su 4.
- Residuo: 1 giallo al 5' (subito dopo una scena) che il narratore vede ma la cui riga non arriva al banner.
- Il rosso del 78' è raccontato dalla riga del mister («Loro in dieci al 78'»), che non dice il nome.

## Guardiano
`npm run cronaca-1390`: 2 partite vere più il braccio rosso.
- A: copertura almeno 80%, misurata 8/9.
- B: righe di solo cartellino 0.
- C: gialli raccontati senza cartellino 0.
- D: rosso con 0 gialli raccontati.

## Controlli
- Verdi: cronaca-1390, falli-818, cronaca-nomi-190, cronaca-motore-167, test:logic.
- `cartellino`: le misure sui gialli (A) passano, ma esce «SONDA CIECA: avatar GLB non montati». In questo clone
  mancano i modelli privati (`npm run asset-prendi` non eseguito): dipende dall'ambiente, non da questa modifica.
- Non girati: gate completo, partita-vera.
