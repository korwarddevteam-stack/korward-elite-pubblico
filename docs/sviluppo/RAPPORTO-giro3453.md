# Giro 3453 · PO-3680 — colorare una persona delle scene di vita costa meno della metà

**Richiesta** (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Causa misurata
Compagna e invitati (matrimonio, casa, auto, barca, mare, nascita, pallone) prendono pelle e capelli dalla figurina ricolorando le trame da capo a ogni scena: `tingiAttoreFigura948`, circa 0,15 s a persona su un computer. Leggere e scrivere le immagini costa pochi millisecondi: il tempo sta nel ciclo sui pixel della testa e del corpo (funzioni e radici per ogni punto).

## Correzione (src/16)
- Stessi conti scritti in fila (`_testa3453`, `_corpo3453`, `_media3453`), tinta della pelle in una tabella di 256 valori.
- Il lavoro resta a fette (32 righe per volta). Teste rasate e ciocche: strada di prima.
- Scartato: tenere le trame pronte fra una scena e l'altra, circa 10 MB a persona.
- Rosso `__CPM_NO_G3453`, testimone `__CPM_G3453` {righe}.

## Prima e dopo (CPU x3, una corsa per braccio, tempo per persona)
| scena | prima | oggi |
|---|---|---|
| casa2 | 436 ms | 259 ms |
| nozze0 (due persone) | 366 + 426 | 258 + 232 |
| mare3 | 489 | 246 |
| nozze1 (due persone) | 539 + 696 | 182 + 156 |
| pallone0 | 510 | 159 |

Media: 495 → 213 ms a persona. Apertura intera nella stessa corsa: nozze1 4,2 → 3,4 s, mare3 4,8 → 4,2, pallone0 2,0 → 1,6, nozze0 12,9 → 12,7; casa2, prima scena della sessione, 8,4 → 8,7 (rumore). Sono tempi del banco, non di un telefono vero.

## Controlli
- Nuovo `persone-svelte-3453` (circa 30 s): sette casi di pelle e capelli, trame identiche pixel per pixel; tempo di una persona 108 → 53 ms (mediana di nove coppie alternate). Con un guasto finto di un solo punto di tinta (`CPM_GUASTO=1`) esce rosso.
- Verdi: capelli-serata-2898, presentatori-3226, figlio-2575, gala-2246, nozze-3273, mappa-unica.
- Non girati: gate completo, partita-vera, catena.
