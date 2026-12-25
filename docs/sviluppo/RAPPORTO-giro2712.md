# Giro 2712 (PO-2939) · Il tiro del compagno parato arriva forte e tocca le mani

**Nota di versione:** quando il portiere para il tiro di un compagno, il pallone arriva forte e gli finisce sulle mani; prima da vicino viaggiava piano e rimbalzava da solo a terra davanti a lui.

- **Segnalato dalla** seconda caccia larga al pallone (`caccia-2543`, semi 811-818, 46 azioni vere): era il difetto più frequente, sei casi.
- **Cause misurate** (`src/12`, ramo `assist_shot`):
  1. la durata minima del volo (0,55 s) valeva anche a 3-4 u dalla porta: 7 u/s, circa 27 km/h;
  2. il pallone arrivava a terra (y 0,22) e le mani stavano a 0,8-1,9 u;
  3. col portiere fermo sulla linea il volo finiva al massimo a x 44,5, 3 u davanti a lui.
- **Correzione** (rosso `__CPM_NO_G2712`): sotto gli 11 u volo più corto e teso; il pallone arriva all'altezza dei guanti; il tuffo parte prima e le mani vanno sul punto del pallone (stessa guida del giro 1680); il punto di lato è più vicino quando il volo è breve; il volo arriva fino al portiere anche se sta sulla linea. Esiti e probabilità non cambiano.
- **Guardiano:** `parata-vicina-2712` (circa un minuto). Verde: mano a 0,36-0,49 u, da vicino 9,3-9,9 u/s. Rosso: 0,82-1,93 u e 6,8-7,2 u/s.
- **Fuori ambito:** tiri dell'eroe, camera, gol dei compagni.
