# Giri 2408-2412 / PO-2635-2639: le partite importanti si riconoscono dalla grafica TV

Mandato del coordinatore (25/12, dopo «spingi più che puoi!» di Antonio): derby, finale, notte europea e partita decisiva devono sembrare importanti nella grafica TV, senza schermate o attese in più, mai due messaggi insieme, leggibile a 384x758.

## Cosa c'era
- Il gioco sa gia' riconoscere l'occasione: `tipoIngresso206` (src/08) sceglie finale > Nazionale > derby > coppa europea > big match (peso >= 7) > normale, e la usa per l'ingresso in campo (regia, coreografia, inno) e per il peso dei gol. In prepartita c'e' il riquadro «BIG MATCH». La grafica TV in campo era invece identica per tutte.
- DECISIONI.md: nessuna decisione contraria (cercato derby/finale/big match).

## Cosa cambia (src/15, nessuno stato salvato)
- `_occ2408`: etichetta e colore dell'occasione da `_ing206` (Finale oro · Derby rosso · Notte europea nel colore della coppa · Big match arancio; Nazionale e partita normale: niente). Rosso `__CPM_NO_G2408`, testimone `__CPM_OCC2408`.
- 2408 apertura (tv225): l'etichetta su fascia di colore davanti alla competizione, bordo superiore nel colore.
- 2409 barra: la riga sotto il minuto dice l'occasione nel suo colore (la competizione resta in apertura e al fischio finale).
- 2410 fischio finale: l'etichetta accanto a «FISCHIO FINALE».
- 2411 intervallo: la fascia «FINE PRIMO TEMPO» nel colore dell'occasione, «DERBY · FINE PRIMO TEMPO».
- Nessun elemento nuovo sul campo: cambiano testo e tinta di elementi che ci sono gia'.

## Guardiano 2412: `npm run occasioni-2408`
Partita vera (save-1540), 384x758, tipo forzato dal banco (`__CPM_TIPO206`). Verde: derby, finale, notte europea, big match con l'etichetta in tutte e quattro le grafiche, testo >= 12 px, contrasto >= 4,5, dentro lo schermo; partita normale senza etichetta; rosso senza etichette.
Nota: sulla carriera dello scudetto (save-190) dopo la premiazione «Salta premiazione» porta alla home senza dopo partita; per questo il guardiano usa save-1540.

Verdi: occasioni-2408 (5 tipi + rosso), intervallo-1986, fine-2007, tabellone-1373, griglia-mobile, design-system, test:logic 81/81, save-compat, career-critical, mappa-unica. Non girati: gate completo, partita-vera.
