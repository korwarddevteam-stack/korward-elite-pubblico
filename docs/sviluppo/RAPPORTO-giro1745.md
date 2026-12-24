# Giro 1745 / PO-1972 — scarpini e calzettoni da vicino

Richiesta di Antonio (24/12): «migliora tutti i dettagli 3D».

**Trovato.** 1) Il calzettone si riconosceva dal colore del disegno («chiaro e poco saturo»): anche lo scarpino bianco lo e', e su punta e collo del piede restavano schegge del colore del calzettone;
orlo e righine avevano i denti. 2) I corpi alleggeriti (compagni, avversari) sono bucati lungo i tagli della trama: una stella sullo scarpino da cui si vedeva il prato, una fessura lunga il polpaccio.
3) Gli stessi corpi hanno lati piu' dritti del corpo pieno: la loro trama usciva dal pannello e prendeva il fondo scuro del disegno.
**Ora.** Ogni punto della trama sa a che altezza della gamba sta (`_calza1745`, src/12): calzettone, righine e orlo si dipingono da li'; fuori dai pannelli il colore viene dal punto del pannello piu' vicino.
I due lati dello stesso taglio si saldano, stesso posto e stessi pesi, cosi' non si riaprono quando la gamba si piega (`_salda1745`, src/11); i buchi rimasti su gambe e mani si riempiono (`_tappa1745`).
**Guardiano** `npm run scarpini-1745` (gambe in scena, posa di partenza): schegge sullo scarpino 0,00% (rosso 2,65%), punti fuori colore sul calzettone 0,12% (6,24%), bordo aperto al polpaccio 0 m (0,64-0,73 m). Rosso `__CPM_NO_G1745`.
**Costo.** Una volta al caricamento, sul banco: 98-182 ms per i due corpi alleggeriti; 90-160 triangoli in piu' per gamba. Nessuna trama in piu', niente a ogni fotogramma. Mai misurato su un telefono vero.
**Provati verdi (verde e rosso):** scarpini-1745, calze-2112 (il suo testimone non conta piu' l'orlo sfumato fra calza e pelle), pelle-1740, piedi-1744, stoffa-1741; test:logic, mappa-unica. In foto: festa, spogliatoio, infermeria, ritiro.
**Non girati:** gate completo, partita-vera, sentinelle (al treno); pigiama dell'ospedale e panchina non guardati.
**Resta:** la suola degli scarpini dei compagni ha ancora tagli aperti, si vede solo da sotto; qualche pezzetto grigio chiaro sul collo dello scarpino.
**Foto:** scarpini-1745-prima-dopo-412.jpg
