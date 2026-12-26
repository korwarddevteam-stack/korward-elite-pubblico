# Giro 3070 · PO-3297: punte nere e puntini scuri sulla gola

**Difetto.** Da vicino, di tre quarti, sopra il colletto della tuta: punte nere sul bordo del collo e una fila di puntini scuri lungo la gola. Visto su eroe e presidente (firma del contratto) e sul mister (ufficio).

**Causa (misurata).** Col giro 1740 la pelle coperta non si disegna e il bordo del collo scende dentro il colletto. I volti preparati in anticipo (Home, disco) si calcolano però prima che arrivi la maglia: tenevano il collo com'era, già tagliato ma non sceso, col bordo a 20-24 mm dentro la maglia invece di 55. In più, sui livelli di dettaglio 1 e 2, 21 e 19 punti doppi della cucitura avevano pesi diversi e a testa girata si aprivano: erano i puntini.

**Correzione.** `_collo1740` (src/11) ricorda di quanto scende ogni punto e dà gli stessi pesi ai punti doppi; `_chioma470` (src/16) fa scendere il collo dei volti calcolati prima; `_collo3070` fissa la testa neutra prima del taglio, così il volto è lo stesso preparato prima o dopo la maglia. Nessun volto sul disco da rifare, nessun programma grafico nuovo. Rosso `__CPM_NO_G3070`.

**Guardiano** `npm run gola-3070` (verde + rosso), righe src/11 e src/16 della mappa.

| | rosso (lod 0/1/2) | verde |
|---|---|---|
| bordo del collo dentro la maglia | 20,3 / 21,9 / 24,3 mm | 55 / 55 / 55 mm |
| differenza fra volto preparato prima e dopo | 191 mm | 0 mm |
| cuciture aperte | 0 / 21 / 19 | 0 / 0 / 0 |

**Verdi:** mappa-unica, collo-1795, pelle-1740, collo-puntini-2960, collo-verso-2023, dentino-2162, volto-1612, maniche-1799, teste-470, volto-478, teste-502, volti-casa-3013, casa-2356, capelli-stempiati-2964, barba-lato-2963.
**Rossi già prima** (stessa prova su una copia della base a main 744): colletto-1817 (pelle 178 px sulla base, 180-192 qui, tetto 12; gira col 1740 spento), collo-luce-1994 (non giudicato, 1 corpo).
**Non girati:** gate, partita-vera, sentinelle, memoria, spalle-146, pelle-240.

Foto: `giro3070-prima-dopo.jpg`.
