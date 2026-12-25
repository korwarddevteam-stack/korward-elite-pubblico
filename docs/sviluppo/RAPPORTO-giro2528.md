# Giro 2528 / PO-2755 — il simbolo della città dove la telecamera guarda

Richiesta (Antonio, 25/12): «mi raccomando voglio anche Salerno, è la citta per me più importante». Con la 7.999.714 il castello c'era ma in partita non compariva in nessuna ripresa provata.

**Causa misurata** (griglia numerata al posto del fondale, partita vera a 384×758): all'ingresso in campo la telecamera vede le righe 260-400 della tela, colonne 1150-1470; nella ripresa larga verso la porta fino a colonna 1250, col tabellone sopra 960-1120. Il castello stava alla riga 150 (dietro la barra del punteggio) e in asse col tabellone.

**Correzione**: `cittaStadio2528` (src/16) prende il simbolo della città (il segno più centrale, o quello dichiarato in `simbolo`: a Genova la Lanterna), lo porta a colonna 1230 con la cima a riga 286 e abbassa case e monti attorno perché non lo coprano. Usata solo dal fondale della partita (src/12). Rosso `__CPM_NO_G2528` = vista del giro 2526/2527. Testimone `__CPM_FONDALE70.simbolo2528`.

**Misure**: 216 città descritte, 215 col simbolo visibile nella fascia (minimo 802 pixel); «costaInglese 115» non ha un simbolo. Salerno 4.060 pixel di giorno, 12.425 di notte (luci comprese); prima 0. Disegno 70-130 ms, una volta sola.

**Guardiano**: `simbolo-stadio-2528` (partita vera giorno, notte, stadio piccolo + tutte le città + rosso). Adattati i miei `citta-stadio-2526` e `citta-finestre-2527` alla nuova posizione (il rosso del 2527 spegne anche il 2528; i riquadri si contano a destra del colle).

**Verdi**: simbolo-stadio-2528, citta-stadio-2526, citta-finestre-2527, stadi-1239, stadi-70, fondale-2476, campagna-notte-2480, collina-2479, save-compat, test:logic, mappa-unica, budget-1631 giorno. budget-1631 notte e pioggia: braccio verde passato, il braccio rosso non è finito nel tempo dato. **Non girati**: sentinelle, gate completo, telefono vero.

**Limite**: durante la scelta e il tiro la telecamera guarda in basso e il cielo non entra nel quadro; nell'esultanza si vedono i tetti, non il castello.

Foto: `foto-giro2528/` (partita vera, club di casa sostituito dal banco).
