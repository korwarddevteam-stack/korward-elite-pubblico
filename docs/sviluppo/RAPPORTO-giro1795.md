# Giro 1795 · PO-2022 — Il collo non è più strappato dentro il colletto

Richiesta di Antonio (24/12): «migliora tutti i dettagli 3D».

**Prima**: da vicino, dentro il colletto, il bordo del collo era a denti con la fodera rossa in mezzo e chiazze di pelle più chiara ai lati; la fascia bianca del colletto aveva un gradino (`giro1795-collo.jpg`, sinistra prima, destra dopo).

**Cause misurate**
- il collo finiva 20 mm sotto il bordo e rientrava di 28 mm: col collo inclinato si vedeva il taglio
- la cima del petto è un pezzo a parte con una trama a tinta unita, più chiara del collo: 183 triangoli visibili su 1965 nella testa vicina, 71 su 756 nella media
- il bordo basso della fascia seguiva i dentini della maglia: salto di 8,5 mm

**Dopo** (`_collo1740` in src/11, `_profilo1742` in src/12, una volta al caricamento): il collo scende 55 mm dentro la maglia, il petto che spunta prende il colore del collo accanto (3 triangoli residui), il bordo della fascia è ammorbidito (1,1 mm). Nessun disegno né triangolo in più.

**Controlli**
- nuovo `collo-1795`, verde e rosso (`__CPM_NO_G1795`) come attesi, nella MAPPA
- verdi: pelle-1740, teste-470, lod-testa-1749, mappa-unica, check-src
- guardati a occhio: eroe, compagno, avversario, portiere da vicino; spogliatoio, ufficio, autografi, festa
- NON girati: gate completo, partita-vera, sentinelle

**Nello stesso ramo**: il braccio rosso di `lod-testa-1749` non si accendeva più coi corpi rifatti (commit 4c786c62), ora sì.

Voce nuova: la cucitura della spalla sulla maglia del portiere è una riga più scura e spezzata.
