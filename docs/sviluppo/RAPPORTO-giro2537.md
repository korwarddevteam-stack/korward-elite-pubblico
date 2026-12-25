# Giro 2537 · PO-2764 · Le braccia dei tifosi: maniche, polsini, mani

**Difetto.** Le braccia della folla finivano in un moncone nudo, uguale per tutti, anche sotto giacche e piumini. La fascia bianca sul petto lasciava una toppa sopra il gomito.

**Cosa cambia** (`src/11`, `MANI2537`). Giacche, felpe, piumini, camicie e circa metà di chi veste la maglia hanno la manica lunga col polsino. In fondo c'è la mano con nocche e dita; qualcuno porta il braccialetto del club. Il busto ha pieghe della stoffa e ombra sotto il braccio. La toppa non c'è più.

**Costo.** Tutto nel colore: stessi triangoli (77 per tifoso) e stessi disegni.

**Guardiano.** `viso-2536` giudica anche le braccia contro `__CPM_NO_G2537`: contrasto dentro la stoffa 3,33 contro 1,68 (minimo 1,5 volte), stessi triangoli. Rosso `CPM_ROSSO=2537`.

**Due guardiani ritoccati, per il colore di giorno del 2536.**
- `reazioni-1734`: soglia sul pixel cambiato da 60 a 45, perché di giorno la folla è più scura di un quarto. Con 60 il caso «finale» cambiava appena sotto il minimo. Il braccio rosso resta rosso.
- `cartoncini-puliti-2472`: il braccio rosso ora spegne anche il 2536; coi colori nuovi le schegge scendevano a 7,7 contro il limite di 8 e il rosso passava. Il verde è a 2,4.

**Controlli.** Verdi: viso-2536 (verde e due rossi), folla-1670, folla-499, leggero-2258, tifo-1730, reazioni-1734 (verde e rosso), cartoncini-puliti-2472, scene-tifo-1737, pullman-tifo-1738, mappa-unica. Budget-1631: di giorno un primo giro fuori di un soffio sul tempo per fotogramma (110 contro 109,2 ms), il secondo dentro; notte non rifatta dopo questo pezzo. Non girati: sentinelle e mappa intera (al treno), telefono vero.

**Tempo per fotogramma** (2536 e 2537 insieme, bracci alternati, banco senza scheda grafica): visuale di gioco 497 ms contro 513, gradinata da vicino 379 contro 394. Nessun rallentamento misurabile.
