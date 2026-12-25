# Giro 2747 (PO-2974) · Il difensore che chiude corre a velocità umana

**Nota di versione:** nella costruzione dell'azione il difensore che va a chiudere non scatta più a 49 km/h: ora corre al massimo a circa 36.

- **Segnalato dalla** seconda caccia larga (`caccia-2543`, semi 811-818): in 17 azioni su 46 un avversario attraversava 5-10 metri a 13 u/s, sempre nei primi due secondi della scena.
- **Causa** (`src/12`): il marcatore scelto dal motore (`_mk143`) usa la guida del portatore del 7.850, che oltre 3 u di ritardo scatta a 13 u/s con spinta 2,5 volte quella normale. Serviva al portatore, che deve stare sul pallone.
- **Correzione** (rosso `__CPM_NO_G2747`): per chi marca e per chi va sul pallone vagante tetto 9,6 u/s e spinta 1,6. Il portatore non cambia. Il punto d'arrivo non cambia e il marcatore ci arriva prima della scelta (0,26-0,60 u).
- **Guardiano:** `marcatore-2747` (partite vere, semi 812 e 815). Verde 9,6 u/s, rosso 13 u/s.
- **Fuori ambito:** corse dell'eroe col pallone, esultanze.
