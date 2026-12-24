# Giro 2110 / PO-2337: le righe degli asciugamani nello spogliatoio

Richiesta: Antonio 24/12, «migliora tutti i dettagli 3D».

**Difetto.** Dietro la testa dell'eroe, gli asciugamani appesi negli armadietti avevano le righe del club strappate.
**Causa.** Ogni riga era una striscia con pieghe sue, diverse da quelle del telo: a tratti ci finiva dietro.
**Correzione.** La riga usa le stesse colonne e la stessa formula di piega del telo, 3 mm davanti (`riga2110`, src/16). Triangoli per riga da 192 a 32, nessuna trama o programma in più. Rosso `__CPM_NO_G2110`.
**Misura** (`npm run asciugamani-2110`, sui vertici veri): punti della riga dietro la stoffa 15,5% → 0; distanza davanti fra 2,2 e 4,1 mm (prima da −19 a +33).
**Prove verdi:** asciugamani-2110, spogliatoio-1752, mappa-unica. Non girati: gate, partita-vera, sentinelle.
