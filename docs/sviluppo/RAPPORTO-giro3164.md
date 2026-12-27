# Giro 3164 · PO-3391 · Le dita non attraversano l'altra mano nell'applauso

**Difetto.** Quando qualcuno applaude in una scena 3D, nel punto più stretto le nocche arrivavano a 1-2 cm e le dita uscivano dal dorso dell'altra mano. Il controllo `presentazione-225` (punto D) lo segnalava rosso anche su main 760.

**Dove** (nocche al colpo più stretto, cm, prima → dopo, banco a passi):

| scena | prima | dopo |
|---|---|---|
| presentazione, eroe | 1,6 | 8 |
| festa nello spogliatoio | 1,2 | 7,7 |
| autografi, un tifoso | 1,1 | 8,2 |
| autografi, un altro tifoso | 1,2 | 3,9 |

Guardate anche parata, spot, scuola, ritiro, ospedale e spogliatoio (con una taratura precedente): nessun colpo sotto 4,9 cm, né prima né dopo. Resta stretto un tifoso agli autografi (4 cm), che usa un'altra clip.

**Causa.** `_batte1618` (src/12) portava a contatto solo i battiti troppo larghi; quelli troppo stretti restavano come nella clip.

**Correzione.** Il punto troppo stretto si apre fino al contatto (0,28 larghezze di spalle, al massimo 11 cm diviso la larghezza), e il battito si allarga in proporzione a quanto è stato aperto. Rosso `__CPM_NO_G3164`. Vale per le due clip che passano da `_petto1613`.

**Scartato.** Allargare tutti i battiti allo stesso modo (guadagno 1,4): la mano del mister nello spogliatoio saltava di 1,7-1,8 cm in un fotogramma.

**Guardiano.** `npm run applauso-3164` (circa un minuto).

**Prove.** verdi applauso-3164, applauso-1618 (apertura 12,7 cm, minimo 12), applauso-1582, mano-scatti-3147, braccia-1875, festa-braccia-3114, presentazione-225 braccio verde da solo (prima rosso sul punto D), mappa-unica, check-src.

**Rosso già prima.** `autografi-1613`: uguale su main 760 (il suo braccio rosso non separa più).

**Non girati.** Gate, partita-vera, sentinelle, spalle-146, pelle-240, memoria.
