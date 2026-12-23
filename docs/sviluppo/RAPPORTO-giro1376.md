# Giro 1376 (PO-1603) — «Fiducia del mister +15.299999999999997» nel riepilogo della corsa

Trovato da gioca-188 sul treno grande del 23/12. Il riepilogo della corsa (`riepilogoCorsa1243`, src/18, giro 1243)
sottraeva valori decimali e li mostrava cosi' come venivano: «Fiducia del mister +15.299999999999997».

Correzione: Valore, Fiducia e Forma arrotondati all'intero prima di comporre la riga. Rosso `__CPM_NO_G1376`.

Guardiano nuovo `npm run numeri-1376`: chiama `window.riepilogoCorsa1243` con due giocatori sintetici
(fiducia 60,1 → 75,4). Verde: interi. Rosso: decimali. gioca-188 ha anche un controllo nuovo «nessun numero coi decimali
infiniti in Home».
