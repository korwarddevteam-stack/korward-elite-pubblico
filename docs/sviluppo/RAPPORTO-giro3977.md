# Giro 3977 · PO-4204: gli applausi sono calmi

Antonio, 30/12/2026: «Applausi compulsivi, per il resto ok».

**Causa, misurata** (passi di 1/30 s, `battito-3977`): in ogni scena fuori dal campo chi applaude batteva fra 2,0 e 2,5 volte al secondo, fino a 45 colpi di fila senza una pausa.
Il filmato mandato ad Antonio peggiorava la cosa: la scena andava col tempo del filmato, gli applausi con l'orologio vero, e fra un fotogramma e l'altro le mani saltavano. `film-dettagli.mjs` ora ferma anche quell'orologio.

**Regola** (la stessa del mister nello spogliatoio, giro 3959): `_calmo3977` in src/12, chiamata dal punto comune del giro 3150 e dall'applauso sotto la curva.
- da 1,05 a 1,45 battiti al secondo secondo la persona, mani che indugiano aperte e chiudono decise;
- 4-6 colpi, poi braccia giu' per 2,6-4,8 s, poi 3-4 colpi, poi una pausa piu' lunga; numero di colpi, ritardo e pausa cambiano da persona a persona;
- in pausa le mani stanno di lato alle cosce; chi e' seduto le posa sulle cosce (`_posa3977`). I bambini seguono (`_palmi3408`).

Rosso `__CPM_NO_G3977` = com'era. Guardiano `npm run battito-3977` (accademia, vivaio, murale, scuola, ospedale, parata; verde e rosso).
`applausi-3150` e `applausi-bimbi-3408` giudicano il gesto: girano col ritmo di prima in tutti e due i bracci.

Non toccati: lo spogliatoio (giro 3959, ramo suo), i tifosi sugli spalti della partita, le clip che battono le mani da sole una o due volte.
