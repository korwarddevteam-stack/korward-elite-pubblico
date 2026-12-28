# Giro 3309 · PO-3536 — le scritte del club si leggono con ogni coppia di colori

**Difetto.** Nelle scene 3D fuori partita nome e sigla del club erano scritti col secondo colore sopra il primo. Con due colori di luminosità vicina la scritta spariva (sciarpa della firma, cartello dell'area medica, fascia e tappeto dello spogliatoio, cartello della scuola calcio, striscioni del ritiro, gonfaloni della presentazione, pullman, parata, aereo, centro sportivo, scudi).

**Misura.** Contrasto WCAG fra i due colori dei 252 club: 27 sotto 2, 49 sotto 3 (la soglia per le scritte grandi). Club di prova rosso su blu: 1,4.

**Correzione.** `_ink3309(fondo, testo, scala)` in src/16: contrasto da 3 in su, il colore resta quello del club; sotto, bianco o quasi nero, quello che stacca di più. `scala` è il fondo scurito da un velo. Nell'ufficio il nome bianco in cima alla foto dello stadio stava sul cielo chiaro (1,9): ora ha una fascia scura sotto. Nessun disegno, triangolo o trama in più. Interruttore `__CPM_NO_G3309`.

| | prima | dopo |
|---|---|---|
| club con scritte sotto 3 | 49 su 252 | 0 (minimo dei corretti 4,8) |
| club che si leggevano già e cambiano colore | – | 0 |
| cartelli, sciarpa, scudi col club rosso e blu | 1,4 | 6,7 |

**Guardiano** `npm run scritte-club-3309` (riga src/16 della MAPPA): apre sei scene con un club rosso e blu e misura ogni scritta del club nel momento in cui viene disegnata; `CPM_SCENE=…` per le altre scene, `CPM_ROSSO=1` per il braccio rosso (15 NO). La luminosità della scritta si legge dall'inchiostro dichiarato, non dalla media dei punti: i bordi sfumati delle lettere piccole abbassavano la misura.

**Provate** firma, fisio, infermeria, spogliatoio, festa, scuola, presentazione, ufficio, ritiro, pullman, autografi, aereo, beneficenza, parata, spot, bordocampo, zonamista.

**Lasciate com'erano:** la trama di sigle appena accennata sul tappeto della presentazione (decorazione, trasparenza 0,16) e gli stemmi sulle maglie.

**Controlli verdi:** scritte-club-3309 (e il suo braccio rosso), firma-1178, firma-1019, fisio-mani-3146, infermeria-1018, scuola-1770, scuola-1172, revisione-1775, presentazione-1758, presentazione-1179, spogliatoio-1177, spogliatoio-1026, parata-1755, ufficio-1169, dettagli-2053, copie-1952, mappa-unica.

**Rosso non di questo giro:** ritiro-1774 punto B (colore delle colline: −47,6 contro −10,8), uguale sulla base 7.999.760 (−47,4 contro −10,9).

**Non girati:** gate, partita-vera, sentinelle (al treno).
