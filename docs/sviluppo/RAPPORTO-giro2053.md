# Giro 2053 · PO-2280 — I dettagli visti da vicino, fuori dal campo

Ventuno scene riguardate in verticale (384 × 758), a figura intera e da vicino, in più istanti. Interruttore unico `__CPM_NO_G2053`, tutto in `src/16`.

| Scena | Prima | Ora |
|---|---|---|
| Beneficenza, sala stampa | pubblico di spalle fatto di solidi (busto a sacco, testa a casco) | corpi seduti ricavati dal calciatore già in memoria: spalle, giacca, collo, capelli, gambe |
| Sala stampa | telefoni azzurri tenuti da una palla | lo schermo riprende la conferenza, la mano ha palmo, pollice e dita |
| Infermeria, fisioterapia | calzoncini rigidi, larghi come un tubo da seduti (orlo a 4,7 cm dalla gamba) | orlo sulla coscia (1,8 cm); camice lungo per il medico |
| Spot, scuola calcio | anello rigido col ginocchio alzato, triangolino di maglia alla vita | calzoncini che seguono coscia e maglia |
| Spot | scritte del ciak che entravano nella tavoletta | piatte sulla tavoletta (0° contro 1,8°) |
| Ospedale | gambe del pigiama dipinte come una calzamaglia | pantaloni larghi fino alla caviglia (6,5 contro 2,7 cm del modello) |
| Ufficio | schienale più corto della sua imbottitura | arriva al bordo (1,30 contro 1,16 m) |

## Costo
Si disegna solo chi è inquadrato (12-13 persone su 24 in verticale: `vedi` in `_vivi1903`), schienali e chiome prima del resto, luci additive ritagliate, cartelli con luce agli angoli.
Un disegno, bracci alternati V-R-R-V: beneficenza 44,9 · 45,1 ms contro 42,6 · 45,3; sala stampa 42,6 · 44,5 contro 42,1 · 43,0 (misurata prima degli ultimi alleggerimenti). Nessun file nuovo.

## Prove
Guardiano `npm run dettagli-2053` (sei scene, verde e rosso; riga di `src/16` nella mappa). Verdi: infermeria-1753, infermeria-1018, seduto-1710, ospedale-1772, spot-1773, scuola-1770, ufficio-1771, sala-1751, sala-1187, tifosi-1904, prese-2050, mappa-unica, persone-1902 (beneficenza, sala, infermeria, fisioterapia, ospedale, scuola), visi-2047 (scuola, ospedale: intero supera i 5 minuti).
- persone-1902: il braccio rosso spegne anche il 2053, altrimenti confronta col salone vuoto già alleggerito. Soglia uguale.
- impegni-863: spot chiuso a 5.990 ms contro un minimo di 6.000 con tre prove insieme; rifatto da solo 6.801 ms, verde. carico-2052: parata rossa con tre prove insieme (corpi contati in momenti diversi), verde da solo.
- GIÀ ROSSI sul commit di partenza, rifatti lì: mani-cosce-1884 (57 mm; qui 48) e orlo-1586 (il braccio rosso non riproduce più).

## Non toccato
Cucitura tratteggiata sul dorso della mano nella firma, volti uguali nel ritiro, scarpe tutte bianche in presentazione (thread dei calciatori); braccia corte e polsi in autografi e festa (thread delle braccia).
