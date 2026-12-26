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

## Seguito: scambio e tiro, scivolata dopo il gol
**Nota di versione:** dopo lo scambio col compagno si tira dal limite dell'area e non più addosso al portiere.

- Misura su sei partite intere (semi 821-826): un tiro dell'eroe restava a 10,7 u dalla porta e 6,7 dal portiere (seme 822, terzo highlight). Causa: il blocco «il dai ha il suo vai» (`__CPM_NO_BU229`, src/12) aggiunge fino a 5 u di corsa dopo il tetto del giro 2762. Ora, quando l'eroe poi tira, il «vai» si ferma a 15 u dalla porta: calcio a 14,6 u. Esito identico.
- La festa a velocità umana (giro 2749) accorciava la scivolata sulle ginocchia (96 → 57 fotogrammi in ginocchio, `aereo-2381` rosso): la scivolata parte ora anche a corsa più lenta, dopo 7 u (153 fotogrammi, controllo verde).
- Guardiano: quinta parte di `distanza-tiro-2762`, «SCAMBIO E TIRO» (16,2 u contro 12,8 col rosso `__CPM_NO_G2763`).
- Video: `giri/giro2763/scambio-prima-dopo.mp4`.
