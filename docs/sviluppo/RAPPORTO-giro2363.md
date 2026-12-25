# Giri 2363-2364 · PO-2590/2591 · Il tiro, la testa e la rovesciata partono senza scatti

**Nota di versione:** Quando parte un tiro, un colpo di testa o una rovesciata, il piede d'appoggio si stacca da terra in modo naturale invece di girarsi di colpo.

Richiesta di Antonio, 25/12: «concentriamoci sul realismo, la fluidità dei movimenti (braccia, gambe, ecc)».

## Causa misurata
Le clip sono lisce. Lo scatto nasceva quando il piede tenuto fermo a terra (`_passi469`) veniva lasciato: posizione e orientamento passavano dal punto fermo alla posa del gesto in un fotogramma (33 ms).

## Correzioni (src/12)
- 2363: la rete contro i salti delle ossa (`_liscio2316`) lavora anche nei primi fotogrammi del gesto e, sul colpo di testa, sui piedi. Rosso `__CPM_NO_G2363`.
- 2364: al rilascio il piede si allontana dal punto fermo con continuità e l'orientamento parte dall'ultimo piede disegnato. I portieri tengono la loro regola. Rosso `__CPM_NO_G2364`.

## Misure (massima rotazione di un osso della gamba in un fotogramma, primi 14 fotogrammi del gesto)
| Scena | prima | dopo |
|---|---|---|
| rovesciata (gi1) | 58° | 33° |
| calcio (gi9) | 48° | 36° |
| colpo di testa (gi7) | 23° | 17° |

Guardiano nuovo `inizio-gesto-2363` (circa 45 s, verde e rosso insieme).
