# Stadio dei provini: rivestito il muro sotto i LED

Antonio, 29/12: «va bene lo stadio dei provini, migliorerei solo un pò la tribuna, c'è un muro di cemento sotto i led».
Voce nuova: numero di giro e PO da assegnare dal treno.

- **Causa.** Fra il prato e la fascia col nome (y 0-1,95) restava nudo il basamento delle quattro tribune: si vedeva negli angoli, accanto al tunnel e dietro le panchine.
- **Modifica.** Pannelli imbottiti nel colore di casa, con giunte, filetto chiaro e zoccolo scuro (`_pannProv` in src/11). Li chiede solo src/15 nei provini (`tpl.pannelliProvino`).
- **Dove altro.** Lo stadio di riserva (`stadiumConfigFor(null)`) in partita arriva solo dai provini; club, nazionali e finali non hanno il campo e restano uguali.
- **Costo.** +5 mesh, +10 triangoli, una trama 512x128, un materiale.
- **Guardiano.** `npm run pannelli-provino` (verde e rosso), nella MAPPA riga src/11 e src/17. Interruttore `__CPM_NO_PANNPROV`. Foto: `pannelli-provino-foto.mjs`.
- **Girati.** pannelli-provino, stadio-3588, cartelloni-1674, mappa-unica verdi. tunnel-245: braccio verde 20 stadi 0 guasti e braccio rosso visto, poi interrotto dal tetto di 560 s prima della fine del comando. Non girati: sentinelle e gate completo, li gira il treno.
- Aspetto approvato da Antonio il 29/12 alle 19:37: «Va bene».
