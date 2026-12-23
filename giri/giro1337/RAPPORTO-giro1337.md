# Giro 1337 · PO-1564 — il controllo delle teste negli highlight non visita più tutta la scena

Voce: fluidità degli highlight a CPU x2/x4 (coordinatore 22/12, blocco 1330-1339).

## Misura
Highlight forzati (gi14, gi50), corpi accesi, telefono 412 px, CPU x4, profilo CPU di 5 s:
- JS a fotogramma: mediana 50-59 ms, picchi 104-109 ms; il resto del tempo è disegno della scheda grafica simulata (non giudicabile sul banco).
- `difesa520` (autodifesa delle teste, src/16) gira ogni 1,5 s e visitava tutta la scena con `traverse` (13.600 nodi negli highlight):
  3,5-3,6 ms a chiamata a CPU x1 (~14 ms a x4), tutti in un solo fotogramma.
  Le altre voci grosse sono il disegno di three.js, i mixer e la cottura delle teste in coda: lavori veri, non toccati qui.

## Correzione (src/16)
Le teste nascono tutte in `testa470` (unico punto che scrive `userData.testa470`): lì il corpo si annota in un registro con
riferimento debole (`_reg1337`, nessuna memoria trattenuta). `difesa520` prende dal registro i corpi ancora appesi alla scena,
ordinati come li incontrerebbe la visita (percorso degli indici dei figli: l'ordine decide il giro a turno dei campioni).
Rosso `__CPM_NO_G1337` = visita di prima.

## Dopo
- `difesa520`: 3,5-3,6 ms → sotto il decimo di millisecondo (non misurabile col timer della pagina) a CPU x1.
- Liste identiche alla visita in 6 momenti su 6 (stessi corpi, stesso ordine).

## Guardiano
`npm run difesa-1337` (partita vera, corpi accesi): liste uguali, almeno 3 teste, costo ≤ 0,5 del rosso.
Braccio `CPM_ROSSO1337=1`: rapporto 0,79 (rosso).
Righe MAPPA `src/16-` e file.

## Altri controlli
Verdi: volti-difesa-520 (con i due rossi), volti-gpu-590, test:logic, mappa-unica.
Non girati: validate-situations, partita-vera e il resto della riga src/16- (li gira il treno).
