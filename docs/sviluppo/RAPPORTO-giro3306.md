# Giro 3306 · PO-3533 — Le fasce della maglia girano attorno alla manica dei bambini

**Difetto visto:** scuola calcio, ospedale e mascotte con un club a fasce orizzontali: sulle spalle dei bambini una macchia scura e una bianca, e le fasce lungo il braccio invece che attorno.

**Causa:** il disegno della maglia si stende di fronte, sulla posa a braccia larghe: l'altezza di un punto della manica non diceva quanto era lontano dalla spalla.

**Correzione** (`_maniche3306`, src/16): sulla manica l'altezza si legge come se il braccio pendesse lungo il fianco, con un passaggio graduale sulla spalla. Solo le maglie a fasce; stessi triangoli e stessa trama. Si calcola una volta per modello. Interruttore `__CPM_NO_G3306`.

**Misura** (quattro bambini): girando attorno al braccio il disegno cambiava di 6,9 cm (una fascia ne misura 6), ora di 0,8.

**Guardiano:** `npm run maniche-fasce-3306` (10 s, verde + rosso), nella riga di src/16 della MAPPA.

**Rifatti, tutti verdi:** maniche-fasce-3306, gambe-bimbi-3125, calzoni-figlio-3126, orlo-pigiama-3288, bimbi-pelle-1880, bimbi-pronti-3184, copie-1952, bimbi-1095.

**Non girati (al treno):** gate, partita-vera, sentinelle, bambini-236.
