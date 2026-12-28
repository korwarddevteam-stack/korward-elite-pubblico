# Giro 3308 · PO-3535 — Il gomito piegato senza lo spicchio scuro

**Cosa si vedeva.** Nelle scene fuori partita, a braccio piegato, nella piega del gomito c'era uno spicchio scuro a bordi netti (visto in infermeria, su tutti e due gli avambracci), e il gomito era a spigoli.

**Causa.** Sul corpo delle scene (lod1) la pelle attorno al gomito ha triangoli lunghi fino a 14 cm e il peso passa dall'omero all'avambraccio di colpo: piegando, qualche triangolo si rovescia e prende la luce dal verso sbagliato.

**Correzione (`src/11`, `_gomito3308`).** Una volta sola, sul modello in cache, solo sul lod1: entro 9 cm dal gomito i lati più lunghi di 4,5 cm si dividono a metà, e il peso passa da un osso all'altro in 16 cm lungo la bisettrice del gomito. I punti di prima non si spostano a braccio disteso. Il lod0 è già fitto e il lod2 (partita, da lontano) non cambia. Rosso `window.__CPM_NO_G3308`.

**Misura.** Pelle entro 14 cm dal gomito che prende la luce al contrario, otto viste per lato, per mille punti di pelle vista: a 60° 5,6 → 4,0 · a 90° 12,4 → 6,0 · a 120° 24,9 → 5,8.

**Costo.** 12.088 → 12.672 triangoli per corpo (+4,8%), 4-10 ms una volta sola al caricamento. Nessuna trama, nessun programma, nessun lavoro per fotogramma in più.

**Provato e scartato.** Girare le diagonali dei triangoli (spostava il difetto); stessa luce sui due lati della pelle (le macchie aumentavano); solo i pesi senza dividere i triangoli (lo spicchio restava).

**Non è un difetto del gioco, per quanto misurato.** La fila di puntini lungo l'avambraccio e quelli sulle strisce scure della manica: i punti doppi della maglia coincidono bit per bit, e senza levigatura dei bordi i punti isolati scendono da 30 a 3 (solo retro) e da 36 a 13 (due lati). È quasi tutto il disegno software del banco; su un telefono vero non l'ho potuto verificare.

**Guardiano.** `npm run gomito-piega-3308` (~8 s), rosso con `CPM_ROSSO=1`. In mappa sulla riga di `src/12`.


**Controlli verdi.** gomito-piega-3308 (e rosso col rosso), omero-2977, manica-2978, manica-1843, maniche-1799, mani-pulite-2666, polsino-2022, maglia-puntini-2825, manica-tuta-3307, pieghe-maniche-2860, infermiera-1049, copie-1952, mani-capitano-3183, polsi-2375, polso-1878, gomito-1592, mappa-unica. volti-neri-3182: con altre prove accanto non ha giudicato (18 visi su 40), da solo verde.

**Rossi non di questo giro.** braccia-1875: il suo braccio rosso non si vede, identico sulla 760. budget-1631: megabyte scaricati 33,1 su 31,8 (questo giro non aggiunge file) e, con altre prove accanto, tempi di calcolo sopra il tetto; rifatto a macchina più libera, notte gi50 da 83,6 a 44-54 ms. Triangoli e chiamate dentro il tetto.

**Non girati.** Gate completo, partita-vera, sentinelle.
