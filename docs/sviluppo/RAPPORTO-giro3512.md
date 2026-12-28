# Giro 3512 / PO-3739: si calcia da una distanza vera anche nelle scene con la zona larga

**Richiesta (Antonio, 25/12):** «Molto spesso i tiri sono ravvicinati al portiere e le conclusioni sono veramente poco naturali».

**Causa misurata.** La regola del giro 2763 arretrava le scene guardando il centro della zona di partenza. Una zona larga (x 78-88) passava, e l'eroe poteva nascere al bordo vicino alla porta.

**Correzione (src/04).** Le 24 scene col pallone già dell'eroe arretrano finché il bordo della zona sta a x 84 (14,6 u dalla porta). Zona vecchia e spostamento restano in `_s2762`: scelta della scena e probabilità non cambiano (punto letto dall'esito spostato di 0,000). Tap-in, deviazioni, controbalzi ed errori del portiere restano sotto porta. Rosso `__CPM_NO_G3512`.

| scena | calcio prima | calcio dopo |
|---|---|---|
| gi97 Scarta il portiere in uscita | 4,9 u | 17,2 u |
| gi145 Fai il gol dell'anno | 9,6 u | 13,5 u |
| gi98 Tunnel in area | 10,0 u | 16,2 u |

**Prova:** `distanza-tiro-2762`, misura «bordo della zona» (verde 0 su 83, rosso 24). La parte «scambio e tiro» usa otto scene che hanno lo scambio in tutti e due i bracci: 6 coppie, prima 2. Firme golden rigenerate perché le scene partono da un altro punto.

**Altre prove riparate, soglie invariate.** `tiri-367`: leggeva il primo fotogramma già dietro la linea di fondo, fino a un metro più largo del punto vero; ora il punto d'uscita sta sulla retta fra i due fotogrammi (gi0: scarto dal bersaglio da 0,79 a 0,00). `parata-vicina-2712`: gi57 e gi60 non mostravano più il difetto nel braccio rosso (identico con i giri 3510-3512 spenti); sostituite con gi24 e gi25.
