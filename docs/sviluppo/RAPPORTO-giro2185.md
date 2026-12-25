# Giro 2185 · PO-2412 — la scarpa di chi e' vestito, pulita fino all'orlo · unione con main 7.999.696

Richiesta: «migliora tutti i dettagli 3D» (Antonio, 24/12).

## Il ritocco
Il giro 2049, gia' su main, aveva reso piano l'orlo dei pantaloni. Restavano righe grigie doppie sotto l'orlo e puntini chiari sulla stoffa (medico, scarpe bianche). Causa: appena fuori dai pezzi della scarpa la trama era gia' color pantalone (55,8 % dei campioni) e il contorno della scarpa macchiava la stoffa accanto.
Ora (`_trama573`, src/12, interruttore `__CPM_NO_G2185`) la scarpa si disegna come la mano del giro 2184: continua 8 punti oltre i suoi pezzi, e la sfumatura dell'orlo si misura lungo il piano del 2049 (`ORLO2049`, invariato).
Misura (`npm run orlo-2185`): 55,8 % → 0,0 %; confine dal piano 77,3 → 1,1 mm (i 77 mm erano le macchie sulla stoffa).

## L'unione (conflitto fra 2049, 2050, 2183, 2184)
Tenuti gli effetti di tutti e quattro:
- orlo: piano del 2049; polsino: piano del 2184; stesso disegno per i due;
- vita e cavallo: forma del 2183 (niente pezzi che si strappano) piu' luce liscia e arco del 2049/2050;
- abiti dei ruoli e maniche di stoffa: com'erano su main.
Guardiani adattati: `infermiera-1049` (scena ferma del 2183 + manica di stoffa del 2014); `orlo-2049`, il braccio rosso spegne anche il 2183, che da solo attenua gia' la fascia sul cavallo. Nessuna soglia cambiata.

## Provati verdi sul codice unito
orlo-2185, mano-2184, bacino-2183, orlo-2049, prese-2050, infermiera-1049, tuta-2091, maniche-2014, abito-573, abito-581, polsini-1105, mister-tuta, dita-2113, zona-mista-2048, tuta-1106, mappa-unica.
Foto riguardate: infermeria e spogliatoio (mani, vita, scarpe).

**Rosso gia' prima:** pantaloni-1717 (il suo braccio rosso non separa, anche su main).
**Non provati:** persone-1902, gate completo, partita-vera, sentinelle, budget-1631 (li fa il treno).
