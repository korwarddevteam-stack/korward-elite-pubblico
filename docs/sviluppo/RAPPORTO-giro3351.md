# Giro 3351 · PO-3578 — La fascia diagonale dei bambini va nello stesso verso dell'eroe

**Difetto visto:** scuola calcio (e ogni scena coi bambini in divisa) con un club a fascia diagonale: sull'eroe la fascia scende dalla spalla destra al fianco sinistro, sui bambini andava al contrario e sul fianco si allargava in una macchia lungo l'orlo.

**Causa:** la fascia era disegnata col verso invertito, e il disegno steso di fronte: sul fianco tutta la profondità del corpo leggeva la stessa colonna.

**Correzione** (`_fascia3351` e disegno in `_maglia1109`, src/16): verso giusto; sul busto la larghezza si legge girando attorno al corpo, in cima alla spalla torna quella vera, sulla manica resta fuori dalla fascia. Solo le maglie con la fascia diagonale; stessi triangoli e stessa trama, si calcola una volta per modello. Interruttore `__CPM_NO_G3351`.

**Misura** (quattro bambini, posizione media della fascia davanti, meno = destra di chi la porta): in alto da +8,0 a −7,2 cm, in basso da −10,9 a +6,7. Colorato il 29 % del giro dell'orlo (davanti e dietro).

**Guardiano:** `npm run fascia-bambini-3351` (11 s, verde + rosso), nella riga di src/16 della MAPPA.

**Rifatti, tutti verdi:** fascia-bambini-3351 (sul codice finale), mappa-unica; prima dell'ultimo ritocco sulla spalla, che tocca solo la fascia diagonale: maniche-fasce-3306, scritte-club-3309, copie-1952, gambe-bimbi-3125, calzoni-figlio-3126, orlo-pigiama-3288, bimbi-pelle-1880, bimbi-pronti-3184, bimbi-1095.

**Non girati (al treno):** gate, partita-vera, sentinelle.
