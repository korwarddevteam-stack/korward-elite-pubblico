# Giro 3353 · PO-3580 — La banda ha gli stessi colori su tutte le maglie

**Difetto visto:** con un club a banda verticale (fondo nel secondo colore, banda nel colore del club) i bambini portavano la maglia al contrario di quella dell'eroe; lo stesso la maglia passata di mano nello scambio a fine partita. Con la fascia orizzontale sul petto mancavano i filetti neri e bianchi.

**Causa:** tre disegni piccoli (bambini, due versioni della maglia da scambiare) usavano «secondo colore sopra il primo» anche per la banda verticale, dove la regola è l'opposto.

**Correzione** (`_banda3353` in src/12, `_maglia1109` in src/16): stessa regola dei corpi, delle schermate e dello stemma. Stesse trame. Interruttore `__CPM_NO_G3353`.

**Misura** (pixel delle trame vere): banda verticale 0 punti giusti su 3 prima, 3 su 3 ora, su quattro bambini e su tutte e due le maglie da scambiare; fascia sul petto da 1-2 a 3 su 3.

**Guardiano:** `npm run banda-maglie-3353` (32 s, verde + rosso), nelle righe di src/12 e src/16 della MAPPA.

**Rifatti, tutti verdi:** banda-maglie-3353, fascia-bambini-3351, maniche-fasce-3306, stemma-ufficio-3352, scambio-1031, scambio-1025, scambio-indietro-2742, bimbi-pelle-1880, copie-1952, mappa-unica.

**Non girati (al treno):** gate, partita-vera, sentinelle.
