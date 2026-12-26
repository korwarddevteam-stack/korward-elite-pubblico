# Giro 2898 · PO-3125 · I capelli dei presentatori della Notte dei premi

**Difetto (foto della scena).** Lui: nella figurina è rasato, in scena aveva un casco marrone gonfio con due riquadri neri alle tempie. Lei: crocchia coi lustrini verdi dell'abito, orlo arancione acceso attorno al viso, toppe scure.

**Causa misurata.** Il riquadro lasciato alle sopracciglia (giro 948) era largo quanto la testa e prendeva le tempie; la pittura dell'abito (giro 1902) scambiava la zona della crocchia per stoffa; l'angolo escluso per occhi e bocca copriva anche un pezzo di collo e di crocchia; i pixel di mezzo fra pelle e capelli uscivano 1,7 volte più luminosi.

**Correzione** (`src/16`, `_cranio2898` e il ramo `n98` di `tingiAttoreFigura948`). La chioma di lui rientra fino al cranio e prende la pelle della testa, con la ricrescita scura ai lati e dietro; capelli di lei di una tinta sola, crocchia compresa. Rosso `__CPM_NO_G2898`.

**Misure** (verde / rosso): nero alle tempie 0 % / 28,5 % · cima della testa 1,795 / 1,810 m · luce cima su fronte 0,86 / 0,56 · verde fra i capelli 0 % / 37,3 % · toppe grigie 0,5 % / 35,8 %.
**Costo:** nessun triangolo e nessuna chiamata in più (48 contro 48); la tinta di lui passa da circa 190 a 400 ms sul banco, una volta sola prima della scena.

**Provati e verdi:** capelli-serata-2898 (verde e rosso), smoking-2897, presentatrice-2896, mappa-unica, gala-1757, 1175, 1619, 2246, presentatori-516, 1029, 3d, persone-1902 (gala). **Non girati:** gate, partita-vera, sentinelle.
