# Giri 4044-4046 (PO-4271/4273): il gioco su iPhone

## Giro 4044 (PO-4271): le finestre stanno nello schermo che si vede

Base: main 840 (9af9ac276). Ramo `claude/project-thread-fzqs4z`.

**Difetto.** In Safari su iPhone `vh` conta anche lo spazio sotto le barre del browser. Le finestre alte `90vh`/`88vh` su un iPhone piccolo (375x553 visibili)
uscivano di 17 px in alto: nell'offerta la riga «Offerta ufficiale» era tagliata, nei crediti la testata e la X toccavano il bordo. Misurato con la barra simulata (100vh = visibile + 80 px).

**Correzione.** `alto4044(n)` (src/01) dà `dvh` solo su iPhone e iPad (`-webkit-touch-callout` e `dvh` supportati), `vh` altrove. Lo usano le finestre e i fogli del kit
(src/11), la finestra della Home (src/18) e il tetto sotto lo zoom (src/19). Android e computer: valori identici a prima.

**Misura.** iPhone piccolo: la finestra comincia a -17 px prima, a +55 px dopo, e finisce al bordo in basso. Senza iPhone il tetto resta 508,66 px, come prima.

**Guardiano** `npm run iphone-finestre-4044` (bracci verde, android, rosso `__CPM_NO_G4044`). Le sonde: `tests/visual/iphone-giro.mjs`, `lib/webkit-iphone.mjs`, workflow `iphone-3120.yml`.

## Giro 4045 (PO-4272): l'annuncio della convocazione non copre i pallini

Sull'iPhone piccolo (553 px di altezza) l'ultima riga «CT ... sta per annunciare i 23 convocati.» finiva 7 px sotto l'inizio dei pallini. `_corto4045()` (solo iPhone sotto 600 px)
accorcia lo spazio fisso in fondo da 44 a 18 px. Rosso `__CPM_NO_G4045`, misurato dentro `iphone-finestre-4044`. Android invariato.

## Giro 4046 (PO-4273): in partita nessun tasto sotto la barretta

Gioco installato sulla schermata Home (margine sicuro 34 px): l'ultima giocata finiva a 11 px dal bordo e «CONTINUA» a 13, sotto la barretta di sistema. La scheda della partita
(src/15, `_barra4046`) lascia libero il margine sicuro meno i 10 px che i pannelli hanno già: ora 35 e 37 px. In Safari il margine vale 0, Android è invariato (11 e 13 px, come prima).
Guardiano `npm run iphone-barra-4046`, rosso `__CPM_NO_G4046`.

## Memoria (nessuna modifica)

Motore WebKit su Linux, 8 minuti di carriera e due partite: il processo oscilla fra 2 e 4,9 GB secondo quando il motore butta il vecchio; con la raccolta forzata restano circa 0,5 GB
di oggetti vivi e un solo contesto grafico anche dopo la seconda partita. Nessuna perdita trovata nel gioco. La soglia di un iPhone vero non è misurabile qui.

**Non provato:** un iPhone vero. La barra di Safari qui è simulata.
