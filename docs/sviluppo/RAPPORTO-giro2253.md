# Giro 2253 / PO-2480: le scene dell'eroe sui 90 minuti

**Difetto (test critico 24/12):** in 4 partite di campionato su 5 l'eroe restava 40-49 minuti senza scene.

**Misura prima (partite vere, autoplay seedato, save-1540 e save-190-s12, 8 semi):** media 5,5 scene; 5 partite su 8 con un vuoto di 30' o piu' (fino a 47').
Causa: l'occasione nasce solo con l'eroe col pallone oltre l'avanzamento 64, e dopo un'occasione per mezz'ora il pallone non gli arriva li'.

**Rimedio (src/14, `_vuoto2253`, solo partita vissuta):** dopo 20' senza occasione per l'eroe la ricezione lo cerca di piu' (+8, +18 dopo 27')
e l'occasione nasce gia' dalla trequarti (soglia 56, poi 50); il passo fra due occasioni sale di 3'. Rosso `__CPM_NO_G2253`.

## Scene (partite vere nel browser, stessi 8 semi)

| | regola spenta | regola accesa |
|---|---|---|
| partite con un vuoto di 30' o piu' | 5 su 8 | 1 su 8 |
| vuoto massimo medio | 31,5' | 25,3' |
| scene a partita | 5,50 | 5,75 |

Guardiano `scene-2253` (3 partite di save-1540: verde 1 su 3 sopra 30', rosso 3 su 3).

## Esiti (motore in node, `esiti-2253.mjs`, NS=60: 1440 partite per braccio, stesse partite)

Le 24 configurazioni vere della vissuta S12; ogni scena d'attacco giocata da `giocaScena` con scelta fissa (2 tiri ogni assist).

| a partita | regola spenta | regola accesa | differenza |
|---|---|---|---|
| gol dell'eroe | 0,641 | 0,649 | +1% |
| assist dell'eroe | 0,308 | 0,268 | -13% |
| voto dell'eroe | 7,047 | 7,047 | 0 |
| gol totali | 2,968 | 2,947 | -0,7% |
| scene | 5,57 | 5,70 | +2% |
| partite con vuoto >= 30' | 37,6% | 9,4% | |
| vuoto massimo medio | 29,4' | 24,3' | |

Su 360 partite per braccio i gol dell'eroe erano 0,650 -> 0,719: era rumore, a 1440 la differenza sparisce.
Gli assist calano (circa 2 deviazioni standard): le scene in piu' nascono piu' lontano dalla porta, dove il passaggio decisivo riesce meno.
Gol + assist dell'eroe: 0,949 -> 0,917 (-3%). Limite: la scelta nella scena e' fissa, non quella di un giocatore.

**Altri controlli:** test:logic 81/0, save-compat 15/0, replay, occasioni-dinamiche, scene-221 (6,17 scene a partita) verdi.
Non girati: validate-situations, partita-vera, career-critical.
