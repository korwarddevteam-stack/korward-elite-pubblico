# Giro 1793 · PO-2020 — L'orlo della maglia non è più strappato

Richiesta di Antonio (24/12): «migliora tutti i dettagli 3D».

**Prima**: sul fianco di compagni, avversari e portieri i pantaloncini bucavano l'orlo della maglia con un dentino; lungo l'orlo correva una riga tratteggiata (`giro1793-orlo.jpg`).

**Cause misurate**
- a riposo la maglia sta a 0-5 mm dai pantaloncini: in posa le due stoffe si muovono con ossa diverse e si scavalcano
- all'orlo mancavano due triangolini di maglia nei corpi leggeri
- la riparazione dei corpi al caricamento (`_sotto1740`) si ferma prima sul corpo più leggero, perché il colletto non ha un vertice per ogni spicchio: le riparazioni nuove vanno messe prima di quell'uscita

**Dopo** (`_orlo1793`, `_vita1793`, src/11, una volta al caricamento): i triangolini mancanti si aggiungono, la cintura rientra di 12 mm e sotto la maglia segue le ossa della maglia. Nessun disegno in più.

**Controlli**
- nuovo `orlo-1793`: 12 corpi in posa vera, 8 lati, pantaloncini davanti alla maglia. Corpo leggero 26,6 → 1,9 cm²; corpo medio 12,2 → 1,9. Verde e rosso (`__CPM_NO_G1793`) come attesi, nella MAPPA
- verdi: maglia-1749, pelle-1740, mappa-unica, check-src
- guardati a occhio: spogliatoio, ufficio, autografi, festa, premiazione
- NON girati: gate completo, partita-vera, sentinelle

Voce nuova: `_sotto1740` non ripara il corpo più leggero (pelle sotto le maniche, fodera del busto): da misurare se si vede.
