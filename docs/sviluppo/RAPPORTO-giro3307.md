# Giro 3307 · PO-3534 — La manica della tuta non si strozza a metà braccio

**Cosa si vedeva.** Mister, staff e giocatori in tuta: a metà dell'omero la manica si stringeva di colpo e poi si riallargava, con uno scalino nel profilo e un gradino nella riga del club. Più evidente col braccio lungo il fianco e l'avambraccio in avanti.

**Causa.** La manica lunga è un tubo aggiunto sopra quella corta. Per nascondere l'orlo di quella corta, `_maniche2014` spingeva i suoi punti in dentro di 16 mm: i triangoli che li uniscono ai punti più in alto si stringevano già sopra l'inizio del tubo. In più il tubo seguiva la media dei quattro vertici vicini invece del punto che copre, e girava un po' meno della maglia.

**Correzione (`src/12`, `_taglia3307`).** La manica corta non si sposta più: si taglia su un piano sotto il tubo, e quella che si vede resta com'è. I primi anelli del tubo seguono il punto più vicino sui triangoli della maglia. I bordi della riga si leggono con passo più fine. Rosso `window.__CPM_NO_G3307`.

**Misura.** Larghezza della manica in 24 direzioni, ogni 3 mm lungo l'omero, stessa posa: scalino massimo 9,4 e 10,9 mm → 1,2 e 1,3 mm.

**Costo.** Costruire la manica (una volta per corpo): 90 e 103 ms, contro 117 e 128 ms di prima. Nessuna trama e nessun programma in più.

**Guardiano.** `npm run manica-tuta-3307` (circa 15 s), riga di `src/12` della mappa.

**Rifatti.** Verdi: maniche-1799, omero-2977, manica-2978, manica-1843, tuta-2091, tuta-dritta-2938, schiena-tuta-2928, riga-tuta-2861, tuta-1106, tuta-876, tuta-tasche-2893, pieghe-maniche-2860, infermiera-1049, maglia-puntini-2825, mani-pulite-2666, abito-573, abito-581, inguine-3287, copie-1952.

**Rossi non dovuti a questo giro.** `maniche-2014`: il verde è a posto, è il suo braccio rosso a non cadere (0,43 contro 0,40); quel braccio spegne l'intera manica lunga, quindi non passa da questa correzione; rosso anche sulla base 760 (0,49). `mister-tuta`: una mappa a 1024, già rosso anche sulla base.

**Riparato `tuta-2091`.** Era rosso anche con la correzione spenta (1,568 contro 1,569): scambiava il profilo chiaro sulla schiena (giro 2928) per il bordo della riga della spalla. Ora quella fascia è esclusa. Il braccio 2153 si stampa ma non si giudica più: quei puntini non si ripresentano nemmeno senza la loro cura.

**Non girati:** gate, partita-vera, sentinelle.

**Foto:** `giri/giro3307/manica.jpg` (braccio sinistro prima e dopo, braccio destro prima e dopo).
