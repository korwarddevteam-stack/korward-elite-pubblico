# Giro 2614 / PO-2841 — gambe della squadra sotto la curva

Ramo di partenza: `claude/project-thread-9a1123` (giro 2583, commit e0ad5c4c). Correzione del thread «gambe e piedi», da unire al 2583.

## Difetti misurati (film a 25 fotogrammi/s di scena, ossa dei piedi per fotogramma)
1. **Partenza da fermi in un fotogramma.** `_resto2583` partiva subito alla velocità di crociera: 0 → 5,3 u/s (festa) e 0 → 1,35 u/s (scuse) fra due fotogrammi; la clip di corsa arrivava solo dopo 0,2-0,3 s, con i piedi che scivolavano.
2. **Posa saltata.** I corpi a 26-46 u dalla camera aggiornavano la posa un fotogramma su due (risparmio di animazione `_updateAvatarMixerLod`): nella festa 20-27 fotogrammi su 56 in moto con la posa ferma, nelle scuse fino a 48 su 88. Il corpo andava avanti con i piedi fermi.

## Correzione (src/12)
- `_resto2583`: rampa di partenza a 14 u/s² di corsa e 6 di cammino; dopo la rampa il cammino è quello di prima spostato di metà rampa (arrivo 0,19 s dopo nella festa, 0,11 s nelle scuse).
- `_updateAvatarMixerLod`: durante la scena (`sr.current._c2583`) i corpi della squadra di casa hanno la posa a ogni fotogramma (11 corpi).
- Rosso `__CPM_NO_G2614` spegne entrambe.

## Misure
| | prima | dopo |
|---|---|---|
| salto di velocità max nel primo secondo, festa | 4,84 u/s | 0,57 u/s |
| salto di velocità max, scuse | 1,38 u/s | 0,26 u/s |
| fotogrammi in moto con la posa ferma, festa | 74/618 | 0/660 |
| fotogrammi in moto con la posa ferma, scuse | 178/907 | 0/912 |

Guardiano `npm run curva-gambe-2614` (verde e rosso nella stessa corsa). `sotto-curva-2583` resta verde 20 su 20 col rosso che separa.
Video: `giri/giro2614/curva-prima-dopo.mp4` (festa, metà velocità).
Costo: al massimo 11 aggiornamenti di posa in più per fotogramma, solo durante la scena sotto la curva (in partita nessun cambiamento).
Non toccato: cadenza dei passi (corsa 2,7-3,1 passi/s a 5,3 u/s, cammino 1,56 a 1,37: plausibili), frenata finale (va bene).
