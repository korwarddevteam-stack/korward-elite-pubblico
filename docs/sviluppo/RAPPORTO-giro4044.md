# Giro 4044 (PO-4272): su iPhone le finestre stanno nello schermo che si vede

Base: main 840 (9af9ac276). Ramo `claude/project-thread-fzqs4z`.

**Difetto.** In Safari su iPhone `vh` conta anche lo spazio sotto le barre del browser. Le finestre alte `90vh`/`88vh` su un iPhone piccolo (375x553 visibili)
uscivano di 17 px in alto: nell'offerta la riga «Offerta ufficiale» era tagliata, nei crediti la testata e la X toccavano il bordo. Misurato con la barra simulata (100vh = visibile + 80 px).

**Correzione.** `alto4044(n)` (src/01) dà `dvh` solo su iPhone e iPad (`-webkit-touch-callout` e `dvh` supportati), `vh` altrove. Lo usano le finestre e i fogli del kit
(src/11), la finestra della Home (src/18) e il tetto sotto lo zoom (src/19). Android e computer: valori identici a prima.

**Misura.** iPhone piccolo: la finestra comincia a -17 px prima, a +55 px dopo, e finisce al bordo in basso. Senza iPhone il tetto resta 508,66 px, come prima.

**Guardiano** `npm run iphone-finestre-4044` (bracci verde, android, rosso `__CPM_NO_G4044`). Le sonde: `tests/visual/iphone-giro.mjs`, `lib/webkit-iphone.mjs`, workflow `iphone-3120.yml`.

**Non provato:** un iPhone vero. La barra di Safari qui è simulata.
