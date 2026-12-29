# Giro 3354 · PO-3581 — Presentazione, pullman in trasferta, spogliatoio e firma: lo stemma è quello del club

**Difetto visto:** l'eroe porta lo stemma vero sul petto, ma il cerchio dipinto sul prato della presentazione, il muso del pullman in trasferta, il baule e il pannello dello spogliatoio e il gagliardetto della firma avevano uno scudo o un cerchio inventato con la sigla.

**Causa:** ogni scena disegnava il suo (seguito del giro 3352).

**Correzione** (`_scudo3354`, src/16): i cinque punti usano il disegno vero (`_disegna1838`). Sul prato il nome sotto la sigla non si scrive più: finiva sopra lo stemma, che porta già la sigla. Stesse tele, nessun disegno 3D in più. Interruttore `__CPM_NO_G3354`.

**Misura** (scarto di colore dallo stemma vero, 0-255): prato da 98,8 a 0,9 (il prato è consumato apposta); muso da 99,5 a 0; baule da 100,3 a 0; pannello da 74,7 a 0; gagliardetto da 98,7 a 0.

**Guardiano:** `npm run stemma-scene-3354` (63 s da solo, verde + rosso), nella riga di src/16 della MAPPA.

**Rifatti, verdi:** stemma-scene-3354, mappa-unica, stemma-ufficio-3352, stemma-1838, stemma-pannelli-3335, scritte-club-3309, scritte-muri-3334, pullman-arrivo-2623, firma-1754, presentazione-1758, copie-1952. `spogliatoio-1752`: rosso sul punto D (peso delle immagini, 9,11 contro 7,26 Mpx) con altre due prove in corsa, verde da solo sullo stesso codice (6,75 contro 5,69). Causa non accertata.

**Non girati (al treno):** gate, partita-vera, sentinelle.
