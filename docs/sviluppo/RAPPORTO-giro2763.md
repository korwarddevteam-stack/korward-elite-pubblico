# Giro 2763 · PO-2990 · Anche le azioni scritte a mano si tirano da una distanza vera

**Nota di versione:** «Solo davanti al portiere», «Slalom in area», «Tunnel in area» e altre cinque azioni partono dal limite dell'area: si vedono rincorsa, calcio e volo del pallone.

## Richiesta
Seguito del giro 2762 (Antonio, 25/12: «i tiri sono ravvicinati al portiere e le conclusioni sono veramente poco naturali»).

## Misura
Delle 38 scene scritte a mano in cui l'eroe calcia col pallone già suo, otto partivano a 9,6-12 metri dalla porta: il tiro avveniva addosso al portiere, dentro l'area piccola.

## Cosa cambia
- `src/04`: le otto zone di partenza arretrano come le occasioni del motore (la più vicina passa da 9,6 a 15,6 metri).
- `src/15`: la scelta della scena e la probabilità leggono ancora la zona di prima (`_s2762.z`). Percentuale di gol identica: differenza 0,000.
- Restano vicini di proposito tap-in, deviazioni, ribattute, errori del portiere, corner e cross.

## Guardiano
`npm run distanza-tiro-2762`, quarta parte «SCENE A MANO» (rosso `__CPM_NO_G2763`).
Video: `giri/giro2763/prima-dopo.mp4`.
