# Giro 2232 · PO-2459 — Corpi leggeri quando il calciatore è piccolo nel quadro

**Richiesta** (coordinatore, 25/12): il corpo a media distanza pesa più di quello da vicino, alleggerirlo senza che a occhio cambi nulla.

**Verifica dei numeri.** Sui telefoni (lato corto fino a 500 px) «vicino» e «medio» sono lo stesso file (lod1, 12.241 triangoli): alleggerirlo avrebbe rovinato i primi piani. Lo spreco è altrove: il livello si sceglie una volta sola al montaggio, e nella lettura quasi tutti i corpi medi sono alti meno di 120 punti della tela.

**Correzione** (`_leggeri2232`, src/12, attorno al disegno principale; `_BR2232`, src/11). Un corpo alto meno di 150 punti (ritorno a 180) si disegna con la geometria della sua variante lod2, già in memoria e con le stesse ossa, e riprende subito la sua. Il braccio leggero è quello senza la mano fitta del giro 1747. La maglia leggera entra solo sotto i 90 punti (ritorno a 105) e mai sull'eroe: ha qualche puntino di bordo in più. Nessun cambio nel repository dei modelli. Rosso `__CPM_NO_G2232`.

**Misure** (telefono 384×758, scena ferma, triangoli di un fotogramma):

| scena | prima | dopo |
|---|---|---|
| gi14 | 177.962 | 115.014 |
| gi161 | 186.013 | 112.255 |
| gi64 | 79.748 | 52.424 |
| gi0 | 73.994 | 49.818 |

Tempo di un disegno sul banco (senza scheda grafica): 96,5 → 87 ms a gi14, 69,5 → 66 ms a gi0. Sul telefono vero non è misurato. Al momento del passaggio cambia circa lo 0,5 % dei punti nel riquadro del corpo.

**Guardiano** `npm run leggeri-2232` (rosso `CPM_ROSSO=1`): triangoli, immagine al passaggio, corpo grande identico punto per punto, geometrie rese, nessun programma nuovo.

**Riparato** `neutro-2196`: dal giro 2186 il campo nasce dalla geometria del file, il guardiano leggeva quella vecchia.

**Provati**: budget-1631, leggeri-2232, corpi-1525, ombre-2197, maglia-1749, postura-1334, dita-2113, mano-2184, orlo-2185, suola-1794, scarpe-2229, righe-2109, tondo-2186, neutro-2196, barba-2231, teste-470, mappa-unica. Non girati: gate completo, partita-vera, sentinelle, spalle-146, pelle-240.
