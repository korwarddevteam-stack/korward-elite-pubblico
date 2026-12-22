# Giro 1205 (numero provvisorio) — design-system rosso: un testo a 11 px nella sala stampa

## Rimisura
`node design-system.mjs` sulla 7.999.528 dà ❌, già prima del giro 1204: «1 corpi SOTTO IL PAVIMENTO di 12 px: 16-scene-3d-cerimonie.jsx:666 → fontSize:11».

Il testo è la seconda riga del sottopancia della sala stampa 3D (`SalaStampa1187`, giro 1187), quella con «club · domanda di <giornalista>».

## Causa
L'ho scritto io a mano nel giro 1187, a 11 px, sotto il pavimento di 12 (decisione PO 11/11).

## Correzione
`fontSize:FS.caption` (12).

## Misura
- **design-system:** ✅ ora. Il rosso è il file di prima, che cade sullo stesso punto (misurato sulla base).
- **sala-1187:** verde, e il suo rosso cade.

## Guardiano
È `design-system` stesso, statico, che sta nella catena grafica. Non serve un guardiano nuovo.
