# Giro 1338 · PO-1565 — il giro delle trame in partita (ogni 250 ms) costa un terzo

Voce: fluidità degli highlight a CPU x2/x4 (coordinatore 22/12, blocco 1330-1339).

## Misura
Profilo CPU degli highlight a CPU x4 (gi14/gi50, corpi accesi): fra i compiti fuori dal fotogramma, il più grosso è il giro dei
giri 16/219 (src/12, `setInterval` ogni 250 ms): carica sulla scheda le trame non ancora caricate e calcola la firma dei materiali.
Visitava tutta la scena: **13.592 nodi, di cui 2.514 con materiale** (il resto sono ossa). Misurato col testimone sul banco a CPU x1:
**5,5-7,2 ms a giro** (~25 ms a x4, quattro volte al secondo).

## Correzione (src/12)
1. `_conMateriale1338`: elenco dei soli oggetti con materiale, nell'ordine della visita, rifatto quando la scena cambia forma
   (`add`/`remove`/`clear` di three contano una versione; il gioco non tocca mai `children` a mano, verificato con grep) e comunque
   ogni 8 giri (2 s). I materiali si leggono dal vivo dagli oggetti dell'elenco.
2. Un materiale condiviso da più oggetti si scorre una volta per giro (le sue trame sono già segnate dopo il primo); la firma somma
   ancora ogni oggetto, come prima.
Rosso `__CPM_NO_G1338` = visita di prima. Testimone del banco `__CPM_T1338` (solo `?cpmtest=1`).

## Dopo
Giro delle trame a CPU x1: verde 2,0-2,5 ms · rosso 5,5-6,3 ms (**rapporto 0,32-0,37**). Elenco uguale alla visita in 6 momenti su 6;
firma dei materiali uguale nelle 6 finestre verdi e rosse.

## Guardiano
`npm run trame-1338` (partita vera, corpi accesi): elenco uguale, firma uguale, costo ≤ 0,5 del rosso.
Braccio `CPM_ROSSO1338=1`: rapporto 0,98 · 1,11 (rosso). Righe MAPPA `src/12-|src/13-` e file.

## Altri controlli
Verdi: caselle-219 (nessuna trama non caricata in ingresso, partita e premiazione), tocco3d-219, test:logic 81/81, mappa-unica.
Non girati: validate-situations, partita-vera e il resto della riga src/12- (li gira il treno).
