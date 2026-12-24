# Giri 1902-1904 · PO-2129 / 2130 / 2131 — Le persone fuori dal campo

Richiesta (coordinatore 24/12, Antonio «Spingi»): guardare da vicino presidente, giornalisti, medici, bambini, pubblico di galà e parata.

| Giro | Difetto visto | Correzione | Rosso |
|---|---|---|---|
| 1902 | Presidente, medico, fisioterapista e tifosi tutti con la stessa tuta a righe; presentatori del galà coi vestiti del corpo di base | Abiti a strati (`strati1902`, src/12): completo con cravatta del club, camice, polo, felpa/maglione/giubbotto per i tifosi, smoking e abito da sera | `__CPM_NO_G1902` |
| 1903 | Beneficenza: l'eroe parlava a una sala vuota davanti a una parete nera; giornalisti immobili, vicini con giacca e capelli uguali | 24 persone in sala, sipario, leggio del club; ognuno muove testa e busto coi suoi tempi (matrici di istanze) | `__CPM_NO_G1903` |
| 1904 | Bambini bianchi come il gesso in ospedale e a scuola calcio, ginocchia più chiare delle braccia, biondi su pelle scura; tifosi della parata con la stessa mossa nello stesso istante (4 coppie) | Incarnato tarato sulle luci della scena, uno diverso per ogni vicino; la stessa mossa torna ogni nove persone, a pari velocità e sfasata | `__CPM_NO_G1904` |

## Costo (un disegno, mediana di 25, giro migliore di due; banco)
| Scena | Dopo | Prima |
|---|---|---|
| firma | 157,4 ms | 154,8 |
| infermeria | 110,9 | 113,5 |
| fisioterapia | 101,4 | 98,5 |
| galà | 79,4 | 80,6 |
| sala stampa | 60,2 | 61,6 |
| beneficenza (con 24 persone in più) | 67,6 | 68,6 |
| scuola calcio | 138,2 | 132,4 |
| ospedale | 87,0 | 85,9 |
| autografi | 187,0 | 187,7 |
| parata | 216,3 | 214,7 |

Differenze entro il rumore del banco (circa 10%). Le persone sedute si muovono in 0,04 ms per passo. La beneficenza paga il pubblico con pavimento e palco a materiale più semplice.

Non cambia il mister (resta in tuta) né le braccia (`_spalle146`, `braccia_SF3`, `_posa1619`, `_mani1581`, `_piedi1716`).

## Guardiani
`persone-1902` (abiti, platea, bambini, costo; verde e rosso V-R-R-V) e `tifosi-1904` (coppie gemelle: 0 nel verde, 4 nel rosso), righe src/12 e src/16 della MAPPA.

Rigirati 54 controlli delle scene toccate più test:logic e mappa-unica. Rossi: firma-1178, polsini-1105, abito-581, pantaloni-1717, scuola-1172, tutti e cinque rossi anche sul commit precedente (bc509fef), rifatti lì sullo stesso banco. Non girati qui: gate completo, partita-vera (li fa il treno).

Limiti dichiarati: i bambini hanno un solo modello di viso, fra vicini cambiano incarnato, capelli e statura. Nella foto degli autografi il «prima» è stato preso quando non tutti i tifosi erano ancora entrati.
