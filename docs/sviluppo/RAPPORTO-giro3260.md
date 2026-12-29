# Giro 3260 · PO-3487 — Festa nello spogliatoio: il secchio fuori dai corpi, e cade davvero

Trovato rifacendo festa-1616, rosso anche sul rilascio di prima: il controllo aveva ragione sul secchio.

## Cause

1. Versata l'acqua, il secchio tornava in basso davanti al petto e restava 10 cm dentro la pancia di chi lo portava
   per un paio di secondi.
2. Poi passava dalle mani al pavimento in un fotogramma (oltre un metro).
3. Prima dell'alzata sfiorava di 5 cm la maglia del festeggiato per pochi fotogrammi.

## Correzione (`src/16`), rosso `__CPM_NO_G3260`

Vuoto si tiene di lato, fuori dai due corpi; lasciato cade col peso vero, con un rimbalzo di 4 cm, nello stesso punto di
prima. La presa iniziale è 9 cm più di lato e 3 più vicina.

## Prima e dopo (orologio di scena a 1/30 s)

| | prima | dopo |
|---|---|---|
| maglia o pantaloncini dentro il secchio vuoto | 10,2 cm | 2 cm |
| spostamento massimo del secchio in un fotogramma | 121 cm | 15 cm |
| maglia dentro il secchio prima dell'alzata | 5 cm | 0 |

## Controlli

Nuovo `npm run secchio-festa-3260` (30-70 s, verde e rosso). Riparato festa-1616: contava come applauso davanti al viso le
mani di chi alza il secchio, misurava a tempo fisso una scena che parte con ritardo variabile, e il braccio rosso non
separava più dal giro 2977 (ora li spegne tutti e due: 594 fotogrammi contro 0).
Riparato gavettone-895: il terzo braccio era cieco dal giro 2977; ora spegne anche 2977 e 3260 e torna rosso
(viso 0,10 e 0,09 m contro 0,17-0,18). Due pagine insieme.
Verdi: secchio-festa-3260, festa-1616, secchio-pugno-2157, mani-secchio-2219, gavettone-887, 895, 930, 931,
festa-braccia-3114, mappa-unica.
Non girati: gate, partita-vera, sentinelle, scene-spogliatoio, spalle-146, pelle-240, career-critical.

Cercati scatti di bacino, testa, mani e piedi in altre 16 scene fuori partita (14 s ciascuna, 30 fotogrammi al secondo):
nessun altro scatto da correggere.
