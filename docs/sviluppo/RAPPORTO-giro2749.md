# Giro 2749 / PO-2976 — dopo il gol si corre come uomini

**Difetto.** Dalla caccia larga a occhio (semi 811-818), sul gol del compagno un giocatore vicino alla porta schizzava a 18 u/s (65 km/h), attraversava la porta e finiva oltre la linea di fondo; l'eroe correva a festeggiare fino a 13,4 u/s (48 km/h). 2 gol del compagno su 2 (816 h3, 811 h5).

**Causa misurata** (registro di chi muove ogni corpo, fotogramma per fotogramma): il compagno non ancora partito verso l'eroe era mosso DUE volte nello stesso fotogramma: prima dal driver di formazione (verso il suo posto, la linea di fondo), poi dalla frenata del giro 2616, che riparte dalla velocita' piena. La frenata raddoppiava la corsa invece di fermarla. L'eroe usava lo scatto da 13 u/s previsto per chi rincorre la sua giocata.

**Correzione (src/12).** Rosso `__CPM_NO_G2749`.
- Chi frena per la festa esce dal driver di formazione dal fotogramma dopo; se il driver lo ha gia' mosso, la frenata aspetta un fotogramma. Lo stesso per il gruppo dell'abbraccio (giro 2676).
- La corsa dell'eroe nell'esultanza ha un tetto di 9,2 u/s (33 km/h). Durata della scena, esito e regia non cambiano.

**Guardiano** `npm run festa-corsa-2749` (~3 min, due partite vere, tempo finto). Verde: compagni 8,7 u/s, eroe 7,3. Rosso: 18,9 e 13,4.

**Video** `giri/giro2749/prima-dopo.mp4` (seme 816, scena 3).

**Nota di versione:** dopo il gol di un compagno nessuno schizza piu' attraverso la porta e tu corri a festeggiare a velocita' umana.
