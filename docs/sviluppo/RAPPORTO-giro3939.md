# Giro 3939 · PO-4166 — Divise delle Nazionali

**Difetto (partita vera di qualificazione, Italia-Francia):** la Francia usciva a bande bianche e verde scuro coi calzettoni verdi, l'Italia con una fascia bianca in diagonale.
**Causa:** `kitPatternFor` derivava un motivo dal nome anche per le Nazionali e la terza maglia di `clubKits` era una tinta a caso della tavolozza. Misura: 759 difetti sulle 992 coppie casa/ospite (colore non suo, motivo inventato).
**Correzione (src/13, src/12, src/02, src/16):** tabella `NAZ_DIVISE` con seconda e terza maglia per le 32 Nazionali; tinta unita (Argentina a strisce, solo con la prima); la scelta scarta anche i colori di base che si confondono. Stemmi e maglie dei club identici a prima (verificato dal guardiano).
**Guardiano:** `npm run divise-nazionali` (992 coppie), rosso `__CPM_NO_G3939` (`CPM_ROSSO=1`).
**Non toccato:** i colori della prima maglia (`NAT_CLUB_DATA.c`): Germania, Belgio e Inghilterra restano nera, nera e blu.
Voce nuova: prima maglia di Germania (bianca), Belgio (rossa) e Inghilterra (bianca) come nella realtà; oggi quel colore è usato anche da stemmi e schermate.
