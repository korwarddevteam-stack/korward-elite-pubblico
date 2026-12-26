# Giri 2845-2846 · PO-3072-3073 · Spazio per calciare, giro da vicino

**Nota di versione:** quando calci il difensore non ti sta più addosso; il tiro a giro da vicino gira in modo naturale.

## Richiesta
Antonio, 25/12: «i tiri sono ravvicinati al portiere e le conclusioni sono veramente poco naturali».

## 2845 · Spazio per calciare
- Misura (sei partite intere): sul tiro dell'eroe il marcatore restava a 0,62-0,95 u fino al calcio; gambe che si attraversano, pallone coperto.
- `src/12`, regola dei corpi disegnati (giro 96a): dalla costruzione al pallone partito la distanza minima fra l'eroe che tira e un avversario senza un gesto suo sale a 1,3 u, a 1,2 u/s; poi torna com'era. Le posizioni logiche e gli esiti non cambiano.
- Seconda parte: nel seme 833 (secondo highlight) il marcatore stava coi piedi sul pallone (0,3 u) davanti a chi calciava: ora resta ad almeno 1,1 u dalla linea fra l'eroe e il pallone.
- Guardiano `npm run spazio-tiro-2845` (distanza da chi tira e dal pallone, rosso `__CPM_NO_G2845`).

## 2846 · Il giro da vicino
- Segnalato dal thread dei portieri (seme 642): 1,8 u di pancia su 12,5 u di corda, in mezzo secondo.
- `_pancia2846` è la sorgente unica per volo disegnato, tuffo e punto di passaggio (erano tre copie). Sotto i 18 u la pancia cala; da fuori area è uguale a prima.
- Guardiano `npm run giro-vicino-2846`: 1,38 u contro 2,0 su 14,3 u col rosso `__CPM_NO_G2846`.

Video: `giri/giro2845/prima-dopo.mp4`.
