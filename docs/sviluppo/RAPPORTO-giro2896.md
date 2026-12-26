# Giro 2896 · PO-3123 — La presentatrice della Notte dei premi ha gambe e scarpe da sera

**Difetto (foto della scena vera, 384×758).** Con l'abito a lustrini portava gli stivali del modello dipinti di nero: sembravano calzettoni, col collo del piede grigio, il
bordo a denti sul polpaccio e il tacco verde (la tinta dell'abito).
**Causa.** La trama d'origine ha gli stivali di cuoio; `vestiGala1902` li tingeva di nero solo fra due quote della trama, il resto prendeva il colore dell'abito.
**Correzione (src/16, `_piedi2896` + `_decollete2896`).** Una volta sola, al montaggio: il bordo del gambale si salda alla gamba e la caviglia si stringe; il gambale prende la
pelle della gamba sopra; sul piede si dipinge una decolleté nera, con la scollatura calcolata sulla posizione nel piede e non sulla trama. Nessun disegno, triangolo, programma o file in più.
**Misure** (banco `presentatrice-2896`, tre viste): punti scuri sul polpaccio 82-84 % → 0-0,1 %; verde su piede e tacco 5-8 % → 0; gradino del bordo 5-9 mm → meno di 2 mm.
**Guardiano** `npm run presentatrice-2896` (verde + rosso `__CPM_NO_G2896`, ~20 s), nella riga di src/16 della MAPPA.
**Verdi:** presentatrice-2896, mappa-unica, gala-1757, gala-1175, gala-1619, gala-2246, gala-presentatori-516, gala-1029, gala-3d, persone-1902 (gala).
**Non girati:** gate, partita-vera, sentinelle.
