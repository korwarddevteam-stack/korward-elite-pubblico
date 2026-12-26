# Giro 2897 · PO-3124 — Il presentatore della Notte dei premi è in smoking

**Difetto (foto della scena vera, 384×758).** Lo smoking era il maglione del modello ridipinto: pettorina bianca fin sulle spalle, papillon disegnato in mezzo al petto, orlo a costine in vita.
**Correzione (src/16, `_smoking2897` + `_tinta2897`).** Una volta sola, al montaggio: la giacca scende sui fianchi e si stringe in vita, il giro collo sale e diventa il collo della camicia, il
papillon è un pezzo vero nella stessa forma. Revers di raso, camicia a pieghe coi bottoncini, bottone, pochette, polsini, scarpe nere, disegnati per posizione sul corpo (`_mappa2896`, ora condivisa).
**Costi.** 504 triangoli in più su un corpo solo, nessun disegno né trama in più (48 chiamate contro 48); la vestizione passa da circa 80 a circa 350 ms sul banco, prima che la scena si veda.
**Misure** (banco `smoking-2897`): bianco sulle spalle 81,5 % → 0; petto bianco sotto il papillon 42 % → 97 %; fondo della giacca da 0,927 a 0,849 m.
**Guardiano** `npm run smoking-2897` (verde + rosso `__CPM_NO_G2897`, ~20 s), nella riga di src/16 della MAPPA.
**Verdi:** smoking-2897, presentatrice-2896, mappa-unica, gala-1757, gala-1175, gala-1619, gala-2246, gala-presentatori-516, gala-1029, gala-3d, persone-1902 (gala).
**Non girati:** gate, partita-vera, sentinelle.
