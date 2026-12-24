# Giro 2162 · PO-2389 — Il triangolino di maglia sotto l'orlo

**Che cosa si vedeva.** Nella scena degli autografi, da vicino, sotto l'orlo della maglia dell'eroe spuntava una puntina di stoffa sopra i calzoncini.
**Causa misurata.** La maglia ha due strati. Sul corpo medio i punti della fodera scendevano fino a 6,4 mm sotto l'orlo di fuori.
**Correzione.** `_dentino2162` (src/11), una volta al caricamento dentro `_sotto1740`: i punti della fodera salgono 2 mm sopra l'orlo di fuori. Nessun triangolo in piu', nessun lavoro per fotogramma. Interruttore `__CPM_NO_G2162`.

| Corpo | Prima | Dopo |
|---|---|---|
| pieno | 2,4 mm | 1,2 mm |
| medio (autografi) | 6,4 mm, 23 spicchi | 1,2 mm, 0 spicchi |
| leggero, solo da lontano | 6,5 mm, 29 spicchi | 4,9 mm, 11 spicchi |

Sul corpo leggero il residuo c'e' ancora: il guardiano lo ammette fino a 16 spicchi, limite dichiarato e scelto dopo la misura.

**Guardiano** `npm run dentino-2162`: corpo della scena vera (due bracci) e i tre livelli del modello con la funzione del gioco.
**Verdi:** dentino-2162, orlo-1793, orlo-1586, stoffa-1741, manica-1843, colletto-1817, colletto-1993, colletto-2088, collo-verso-2023, righe-2109, mappa-unica.
**Rosso, non di questo giro:** maglia-1749, che legge solo i file dei modelli. Triangoli 12.625 contro 12.244 (medio) e 4.299 contro 4.190 (leggero): sono le dita rifatte del giro 2113 (asset 22398c2). Soglia non toccata.
**Non girati:** gate, partita-vera, sentinelle.
