# Giro 2797: il vestito e la chiarezza del «Filo»

Voce nuova: PO-3026. Solo con l'interruttore del filo acceso (`?filo=1`), salvo la virgola nel voto medio.

## Cosa vede il giocatore
- Testata col colore e lo stemma del club, prossimo avversario sempre scritto, sette settimane intere (mai mezze caselle). Luce del club sullo sfondo e linee del campo appena accennate.
- Icone disegnate (`Ico2797`) in schede, porte e momenti al posto delle emoji; le scritte dei tasti perdono l'emoji in testa (`spoglia2797`, solo testo, dopo il disegno).
- «Salta settimane» chiede prima di tutto quanto: 2, 4, 8 settimane o fino alla partita che conta / fine stagione. Dice la verita': alle cose piccole risponde il gioco e poi le elenca («Ho risposto io a N cose piccole», col titolo vero della finestra).
- Finestre con lo sfondo sfocato: sotto non si legge piu' un'altra scelta. La festa di un traguardo non sparisce piu' da sola: il dito finiva su «Tienila per dopo» della carta sotto.
- Barra in basso piu' bassa; «Vivi la settimana» dice «poi la partita»; il titolo della settimana e' l'avversario.
- Prezzo scritto prima di pagare, guida iniziale coi nomi dei tasti di adesso.

## Come e' fatto
`src/17`: `ICO2797`, `icoMom2797`, `spoglia2797`, `Spoglia2797`, `tinta2797`, `fascia2797`, `fondo2797`. `src/18`: `_ingr2794`, `_saltaAvvia163(fino)`, `fino2797`, `quante2797`. Un momento nuovo prende la sua icona aggiungendo una riga a `_ICO_MOM2797` (senza riga: il fulmine).

## Prove
- Guardiani `filo-2794`, `squadra-2795`, `affari-2796` braccio verde; foto a 384x758 con testo normale e grande.
- Prove al buio di chi non conosce il gioco (intuitivita' / bellezza): interfaccia di oggi 6 / 7; filo 7, 7 / 7,5, 7,5 / 7, 7,5 / 7, 7 / 6 (la quinta, piu' severa, ha dato le correzioni di questo giro).
