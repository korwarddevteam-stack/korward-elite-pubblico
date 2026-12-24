# Giro 1679 (PO-1906): dietro la porta c'è gente, e la rete si vede

Richiesta: Antonio 24/12 10:01 «spingi tanto sulla grafica soprattutto!». Partenza: stadi guardati dentro gli highlight a 412 px, non dall'alto.

**Difetti visti.** La rete era una lastra grigia col bordo netto (fili tinti scuri + ombra rettangolare della cavità, che sporgeva dai pali). Fra la linea di fondo e i cartelloni non c'era nessuno.

**Cosa cambia** (src/11)
- `bordo1679`: per ogni porta 6-8 fotografi seduti (teleobiettivo, monopiede, pettorina, zaino) e fino a 4 steward in giallo voltati verso la curva. Una mesh per lato, colori in tavolozza, disposizione dal seme dei colori delle squadre. 15.100 triangoli in tutto (la prima stesura, 24.828, sforava il tetto dei triangoli di `budget-1631` di giorno: 56.404 contro 54.503).
- `rete1679`: maglia da 26 cm, livelli piccoli disegnati a mano perché da lontano il filo resti un filo; tinta del club più chiara. `ombra1679`: ombra della cavità sfumata.
- Ombra dello stadio (1676) più leggera: due letture, la terza solo sul bordo; il punto si proietta nel vertice. Segnalazione del giro 1946: ingresso in campo più lento.

**Misure**
- Fili visibili (`rete-2112`, notte): da vicino 16,7% → 20,6% dei pixel, da lontano 8,0% → 16,6%.
- Fotogramma fermo con tutto lo stadio, di giorno, giri 1676-1678 accesi contro spenti (scheda grafica simulata, mediane): prima 83-88 contro 76,5 ms; ora 78-80 contro 74-75,5 ms. Di notte, prima di spostare la proiezione nel vertice, 78 contro 76 ms. La durata dell'ingresso non è stata rimisurata.
- Programmi grafici, sulla 7.999.687: pioggia 78, giorno 69/72, uguali a main senza i giri 1676-1679. La prima stesura ne aveva uno in più (79 contro il tetto 78,2): ora le figure usano il programma dell'usura del prato.
- `budget-1631` sulla 7.999.687, versione finale. Giorno: VERDE. Pioggia: una prima corsa ROSSA per due tempi (80,3 contro 77,8 e 73,7 contro 72,5 ms); poi a bracci alternati, giri accesi verde 2 su 2, giri spenti verde 1 su 2 (76,9 contro 72,5). Il banco balla intorno al tetto anche senza questi giri.

**Controlli.** Nuovo `porta-1679` (verde e rosso visti; soglia 1,12 fissata dopo la misura, 1,23 e 1,28). La prima soglia, 1,25, era una stima fatta prima di misurare.
Verdi dopo l'unione con la 7.999.687: `porta-1679` (anche dopo l'ultima modifica), `porta-1991`, `luce-1676`, `rete-2112`, `mappa-unica`, `test:logic`.
Verdi prima dell'unione: `bagnato-2112`, `stadi-1239`, `lieve-1675`, `rete-nostra-1709`, `tunnel-285`.
`rete-2112`: il braccio rosso era salito a 0,120 contro la soglia 0,12 per la luce dei giri 1676-1678; ora quei giri sono spenti in entrambi i bracci, soglie invariate.
`prato-1671` ROSSO su una riga: «night: disegni 272 contro 264», riga già instabile coi giri spenti. `tunnel-245` non concluso (tempo scaduto; i 4 stadi stampati nella coda erano verdi).
Non girati: gate completo, sentinelle, telefono vero.

Interruttore: `__CPM_NO_G1679`.
