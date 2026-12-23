# Giro 1461 · PO-1688 — il riepilogo «📊 Misura» dice quanto costano le letture di pixel

Dal giro 1424 (tocco-720, punto PREP col Chrome 161 del runner): la PRIMA `getImageData` da una tela 2D della scheda grafica costa
~2 s una volta sola sul 161 simulato, e cade dove capita (pelle delle teste, calzettoni, maglie). Prima di toccare il gioco va misurata
sul telefono vero (coordinatore 23/12 05:04).

## Cosa cambia (solo con la misura accesa)

`src/19` (Misura1250/1075): con la misura accesa (Opzioni › 📊 Misura, o ?misura=1) `CanvasRenderingContext2D.getImageData` e
`WebGL(2)RenderingContext.readPixels` passano da un involucro che conta: durata della prima lettura e dove (menu / scena 3D / partita ·
fase), quante volte, la piu' lunga, il totale. Spenta la misura le funzioni originali tornano al loro posto. Riga nuova nel riepilogo:

    letture di pixel: tela 2D prima N ms (dove) · K volte, max M ms, totale T s · 3D prima N ms (dove) · …

A misura spenta non cambia niente (nessun involucro).

## Guardiano

`npm run pixel-1461` (verde + rosso `__CPM_NO_G1461`): riga presente con una lettura 2D e una 3D, pixel letti uguali con e senza
misura ([51,170,119,255] · [51,102,153,255]), originali rimesse allo spegnimento, nessun errore. Riga nella MAPPA (src/19).
Verdi anche misura-1250, misura-1075, test:logic (81/81).

## Da fare sul telefono

Antonio: accendi «📊 Misura», gioca una partita, «Copia». La riga «letture di pixel» dice se la prima lettura costa anche li'.
Se e' sotto ~100 ms il PREP rosso di tocco-720 e' solo del runner.
