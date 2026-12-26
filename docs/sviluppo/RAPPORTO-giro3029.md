# Giro 3029 · PO-3256 · Il cross preso dal portiere entra nei guanti a velocità costante

**Nota di versione:** quando il portiere esce e blocca il cross, il pallone gli arriva nelle mani senza più accelerare in aria come attirato dai guanti.

**Richiesta (Antonio, 25/12):** «rendere più naturali le conclusioni.»
**Difetto (gi102, gi91, gi87, gi100, esito «saved»).** Nell'ultimo quarto di volo il pallone passava da 19 a 32-36 u/s, frenava a 3-7 davanti al portiere e finiva nelle mani con un saltello.
**Causa (src/12, «Presa del portiere»).** Il richiamo verso le mani sommava la strada che mancava al volo e la correzione: è lo stesso difetto già tolto alla presa comoda (2188) e ai pugni (2404).
**Correzione.** Si corregge solo lo scarto fra bersaglio e mani, piano dal 25% al 95% del volo, e l'arco dura un fotogramma in più per arrivare nelle mani. Rosso `__CPM_NO_G3029`.
**Dopo:** 14-26 u/s fino ai guanti, nessuna frenata.
**Guardiano** `npm run cross-presa-3029` (verde e rosso, circa 50 s). Esiti, probabilità e durata non cambiano.
**Video:** `giri/giro3029/prima-dopo.mp4`.
