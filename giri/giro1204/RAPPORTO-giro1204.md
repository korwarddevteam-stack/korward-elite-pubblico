# Giro 1204 · PO-1430 — spazio-296: i passi «Come si inizia» della home

Questo rosso viene dal treno notturno del 17-18/12 (RAPPORTO-giro1133, sezione D). L'ho rimisurato sulla 7.999.528 e è ancora rosso.

## Rimisura
`spazio-296`, formato pc: «menu-home» e «opzioni» hanno 2 distanze a 10,1 px, contro un tetto di 10. Le distanze sono fra il cerchio «1» e il cerchio «2», e fra il «2» e il «3».

## Causa (misurata con la sonda sul DOM, a 1366 px)
- Il cerchio è 26×26 in CSS, ma a schermo misura 29,1 px.
- La ragione è lo zoom 1,12 di `.cpm-scroll`, la correzione mobile già nota al guardiano.
- Fra due cerchi c'è `gap:SP.sm` (8) più il `marginTop:1` del cerchio, cioè 9 px CSS, che a schermo diventano 10,08 px.

Non è il controllo che sbaglia: è la spaziatura della lista che non usa il token giusto.

## Correzione (src/17, `HomeScreen`)
La lista dei tre passi usa `SP.box` (7), il token del sistema per «lo spazio FRA riquadri fratelli». La linea verticale che unisce i cerchi segue lo stesso valore. Rosso `__CPM_NO_G1204` = SP.sm come prima.

## Misura
- **Verde:** `spazio-296` completo verde: 44 schermate, distanze 6-10 px. I suoi due rossi cadono come devono.
- **Rosso:** con `__CPM_NO_G1204` tornano le 2 schermate cadute a 10,1.
- **Altri controlli:** griglia-mobile verde (14 schermate × 5 larghezze), test:logic 81/0.
- **design-system:** rosso, ma già rosso prima di questo giro (`fontSize:11` in src/16:666, la sala stampa). È una voce a parte, non tocca questo giro.

## Guardiano
`npm run spazio-1204` (formato pc, verde poi rosso deve cadere). Sta nella riga `src/1[17]` della MAPPA. `spazio-296` accetta ora `CPM_ROSSI=<bandiere>`.

Non girati: career-critical, save-compat. Il giro tocca solo la spaziatura di una lista della home.
