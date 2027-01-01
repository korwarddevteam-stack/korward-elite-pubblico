# Giro 4064 · PO-4291 · Esultanza: la maglia sulla testa

**Cosa vede il giocatore.** L'eroe si rovescia la maglia sulla testa e corre a braccia larghe verso la camera, poi la rimette a posto. Nessun nome di persona nei testi del gioco.

**Come è fatto.** `src/12`: `CAPPUCCIO4064`, `_rovescia4064` (la stoffa della maglia vera si rovescia sul capo), `_stoffa4064`. Durante la corsa il gesto si stacca (`_cor4064`) perche' si veda la clip di corsa.

**Misura.** Guardiano `npm run esultanza-cappuccio-4064`: volto coperto 4,3 s, strada di corsa 17,3, mani larghe 1,19 dal centro, braccia fuori dai limiti 1,2%. Rosso `__CPM_NO_G4064`: 0 fotogrammi.


Gesti resi piu' naturali su richiesta di Antonio (31/12 21:28): vedi RAPPORTO-giro4063.

## Terza versione (31/12 notte): movimenti registrati
- Antonio 31/12 22:15: «Ancora non ci siamo, vanno migliorati gesti e naturalezza». Tolte le pose scritte a mano del corpo.
- Busto, testa e braccia ad aeroplano: CMU 143_36. Gambe: corsa CMU 16_35 (la 143_36 e' un trotto da stanza, piedi alzati di soli 0,15). Si mettono insieme in `tools/mocap-4063/aereo.py`; il file e' `assets/mocap-cmu/aereo.glb`, nel repo privato.
- L'eroe non si ferma piu' per tirare su la maglia: lo fa in corsa. A mano restano solo le braccia mentre tengono la stoffa.
- La stoffa segue la testa vera (posa di riposo dell'osso) e non il bacino: prima, di profilo, si vedeva la faccia.
- Appena si ferma rimette giu' la maglia (`_t4064`). Se la ripresa manca il numero non parte.
- Guardiano: la finestra «braccia larghe» finisce a 4,0 s e non a 4,5, perche' ora la maglia si rimette giu' prima; le soglie sono le stesse. Verde: coperto 3,7 s, corsa 8,5, gambe 0,35, larghe 1,25, braccia fuori limite 0%. Rosso: 0 fotogrammi.
- Non fatto: telefono lento, catena completa, altri gol oltre a gi20.

## Quarta versione (notte 31/12-1/1): stoffa vera
- Antonio 23:50-23:51: «migliora qualità della maglia», «le mani attraversano le maglie, migliora la qualità». La maglia ora e' una rete di nodi con peso, attrito e corpo sotto (`telaCrea`, `telaPasso`, src/12), non piu' una forma spostata a mano. Il davanti passa sopra la testa solo dall'alto.
- Le mani prendono l'orlo e chiudono la distanza dalla stoffa anche quando la tirano giu'.
- Guardiano verde: testa coperta 3,5 s, corsa 8,2 m, stoffa dentro la testa 2 nodi al massimo, mano-stoffa 5 cm (limite 7, misura nuova). Rosso: 0 fotogrammi.
- Provata da due gol e con maglia tinta unita e a strisce. Resta: due o tre fotogrammi con pieghe sovrapposte sul petto mentre la maglia torna giu'.
- Peso: circa 7 ms ogni 33 sul banco (stoffa a 240 passi al secondo). Con meno passi la maglia scivola dal viso (guardato a 160 e 120): i passi restano 240 e un telefono che supera 14 ms non la sceglie piu' (`_lento4065`). Non provato su un telefono vero.
