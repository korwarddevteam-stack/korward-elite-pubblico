# Giro 2895 · PO-3122 — Scarpe, non calzini

**Difetto (visto da vicino).** Chi è in tuta o in abito (mister, medico, giornalisti, tifosi, eroe in tuta) aveva ai piedi una macchia a tinta unita: niente suola, niente lacci. Sulle scarpe chiare e marroni traspariva sul fianco un vecchio baffo del modello.

**Correzione (src/12, `_colori2895` e `_SCARPE2895` dentro `_bacino2050`).** Tuta e scarpe chiare: scarpa da ginnastica con suola chiara più alta al tallone, battistrada, linguetta coi lacci, mascherina in punta, tallone e barra del colore del club.
Abito e scarpe scure: scarpa di cuoio con suola sottile, mascherina cucita e tre lacci. Filo d'ombra sotto l'orlo dei pantaloni. Il vecchio disegno del modello passa solo al 15 %.
Stesso shader delle gambe: nessun triangolo, trama o programma in più.

**Guardiano.** `npm run scarpe-vere-2895` (~10 s): suola che stacca lungo il piede, lacci e cuciture, gamba sopra l'orlo identica. Rosso `__CPM_NO_G2895`.
`pieghe-pantaloni-2859` ora giudica con la scarpa vecchia (le cuciture nuove confondevano la prova sulla cucitura dei pantaloni); soglie invariate.

**Verdi:** mappa-unica, pieghe-pantaloni-2859, pantaloni-tuta-2858, caviglia-2862, orlo-2049, bacino-2183, mister-tuta, tuta-876, tuta-1106, riga-tuta-2861, tuta-tasche-2893, abito-581, scarpe-1791, suola-1794, panchina-2015, zona-mista-2048, camice-2717, mani-pulite-2666, giacca-risvolti-2890, giubbotto-felpa-2892, camice-polo-2891.
**Rosso già da prima:** programmi-2194 (64 contro 68, invariato).
**Non girati:** gate, partita-vera, sentinelle (al treno).

![prima e dopo](giro2895-prima-dopo.jpg)
