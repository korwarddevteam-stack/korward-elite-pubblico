# Giro 3609 · PO-3836 — La coda del montaggio della partita a pezzi

**Esito: la correzione è SCARTATA. Resta un guardiano statico che controlla che le pause del montaggio siano sicure.**

## Cosa cercavo
Dopo i giri 3587 (montaggio di ThreeMatchView a pezzi) e 3588 (stadio a pezzi), il pezzo più lungo del montaggio
(`__CPM_W3587.max`) era ancora 0,9-1,2 s a CPU x4. Le misure (marcatori di tempo per istruzione, sonda
`misure/giro3609/mark.cjs`, risultati in `t9.json`) dicono che è l'ultimo pezzo, dopo l'ultimo punto del 3587. In tutto
dura 1,12 s: 0,73 s dal blocco dei corpi a `_lastGk695` (cartelloni, sciarpe, tribune VIP e altro, nessuna voce sopra 0,1 s)
e 0,39 s nel primo disegno (`loop()`).

## Dove si può fermare il montaggio
Durante una pausa del generatore girano le callback asincrone già create. Se una di loro nomina una variabile del corpo
non ancora creata, si ha un ReferenceError. Un'analisi con Babel (`misure/giro3609/tdz2.cjs`) cerca le callback
(then, setTimeout, rAF, addEventListener, osservatori) e segue anche gli helper che chiamano:
- i **28 punti del 3587 sono tutti sicuri**;
- fra il blocco dei corpi e `_lastGk695` non c'è **nessun** punto sicuro: le callback dei modelli nominano `refMesh`,
  `oppMesh`, `_mascots`, `_lu1705` e altre variabili dichiarate più avanti;
- sono sicuri solo `_lastGk695` e il primo disegno.

## Prove, CPU x4, filo acceso, banco v2
- **Due punti** (prima di `_lastGk695` e prima di `loop()`), 3+3 corse: il pezzo più lungo passa da 0,89-0,97 s a
  0,61-0,75 s, ma il montaggio finisce 1,2-1,5 s dopo (4,3-4,8 s contro 3,1-3,3 s).
- **Un punto** (solo `_lastGk695`), 3+3 corse: il pezzo passa da 0,89-1,15 s a 0,67-0,73 s, e il montaggio finisce ancora
  1 s dopo. Il tempo al campo è 32,7-33,5 s contro 29,7-31,1 s.
- Messe insieme le 6+6 corse, la mediana del campo è 32,3 s contro 30,2 s.

Durante la pausa passano prima le callback pesanti dei modelli, e il primo disegno arriva dopo. Il guadagno è 0,25 s
su un fermo sotto le formazioni; il costo possibile è 1-2 s di attesa in più prima del campo. Antonio ha detto che
l'attesa non deve allungarsi, quindi la correzione non va.

## Cosa resta nel giro
Il guardiano statico `npm run yield-sicuri-3609` (riga `src/12-|src/13-`, senza browser, pochi secondi) fa due cose:
- **verde**: almeno 25 punti di pausa nel generatore del montaggio e nessuno a rischio. Misurato: 28 punti, 49 callback,
  0 a rischio;
- **rosso**, nella stessa corsa: aggiunge una pausa alla riga dei cartelloni e deve trovarla. La trova:
  `refMesh (riga 8689) da una callback della riga 6924`.

Serve a chi in futuro aggiunge una callback o una variabile nel montaggio di src/12. Gioco invariato: il file HTML è lo
stesso del 3588 (e9ee48db3), la cui catena è 18/18 su questa build esatta. In questo giro sono stati girati
`yield-sicuri-3609` e `mappa-unica`, entrambi verdi.

Voce aperta: per accorciare quei 0,73 s bisognerebbe spostare le callback dei modelli dopo le dichiarazioni che usano.
È un riordino del montaggio, non fatto.
