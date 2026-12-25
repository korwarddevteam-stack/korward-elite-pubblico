# Giro 2716 · PO-2943 — La festa sul pullman coi visi già pronti

**Cosa vede il giocatore.** Sul pullman dei campioni i compagni hanno il loro viso da subito. Prima quasi tutti comparivano con lo stesso viso provvisorio e lo cambiavano durante la festa.

**Causa.** Sedici teste più il mister si cuocevano solo a parata montata, e il velo aspetta al massimo 10 secondi. In più, sotto il velo la scena continuava a disegnarsi (un fotogramma su quattro) togliendo tempo ai volti.

**Correzione.**
- `parataVicina2716` / `scaldaParata2716` (src/16) ed effetto in src/18: dalla settimana 32, se la squadra è prima o seconda o ancora in corsa in Europa, la Home prepara le teste e le lascia sul disco (via del giro 2356). Alle premiazioni e alla fine stagione da campione si chiedono per la scena.
- `_velo1029`: mentre arrivano i volti si disegna una volta all'inizio e una coi corpi, poi basta. Vale per tutte le scene fuori partita.
- Rosso `__CPM_NO_G2716` per entrambe.

**Misura** (banco).
| | prima | dopo |
|---|---|---|
| parata, corpi senza la loro testa a velo alzato (carriera vera, 17 corpi) | 13-16 | 0 |
| spogliatoio, volti mai preparati (7 corpi) | 3 | 0 |
| autografi, volti mai preparati (9 corpi) | 5-8 | 0 col giro 2715 |
| festa di volti-1029, tempo sotto il velo | 16,4 s | 14,3 s |

**Guardiano** `npm run volti-parata-2716` (~45 s, tre bracci: prima in classifica, rosso, metà classifica dove non si prepara nulla).

**Girati e verdi:** volti-parata-2716, volti-autografi-2715, volti-1029, carico-2052, attesa-2055, velo-nero-2372, volti-ritiro-2228, apertura-1343, parata-rosa-2452, viso-parata-2664, parata-198, mappa-unica, casa-2356 (ora con la parata spenta: il suo salvataggio è alla settimana 38 e in Europa).
**Rosso già prima:** volti-1073 (rifatto sul gioco del giro 2714, stesso esito).
**Non girati:** gate, partita-vera, sentinelle, career-critical.

![prima e dopo](giro2716-prima-dopo.jpg)
