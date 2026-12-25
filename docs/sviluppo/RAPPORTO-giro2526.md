# Giro 2526 · PO-2753 — La città vera dietro gli spalti

**Richiesta (Antonio, 25/12):** «prendi spunto dalla vera città se puoi nelle scenografie fuori dallo stadio».
**Dipende da:** i disegni delle città del giro 2508 (`citta2508`/`panorama2508`, ramo claude/project-thread-tb6wqd, commit 8e94bdc5), già uniti qui.

## Cosa cambia
- In partita il fondale dietro le tribune disegna la città del club di casa: la stessa di parata e pullman. Tutti i 252 club e le 18 Primavera hanno una città; per Nazionali e provini resta il fondale di prima.
- Il punto più riconoscibile (a Salerno il castello sul colle) sta dietro le porte; la tela gira intorno due volte a specchio, così monti, mare e case non si tagliano mai a filo.
- Più è alta la tribuna, più la città sale (26 punti di tela nei piccoli, 60 a 24.000 posti, 150 dai 50.000), altrimenti il tetto la copriva. L'ingrandimento si riduce quando la cima è alta: il castello di Salerno resta intero nel quadro nello stadio vero del club (36.000 posti). Sotto la città alzata ci sono altre file di case.
- Giorno, tramonto, notte; con pioggia, neve e nebbia è velata come prima.

## Costo
Un disegno solo all'apertura della partita: 26-161 ms sul banco. Nessun materiale, triangolo o disegno per fotogramma in più.

## Limite dichiarato
Durante gli highlight la telecamera guarda in basso: negli stadi alti la città si vede poco, si vede bene negli stadi piccoli e medi e nelle inquadrature larghe.

**Interruttore:** `__CPM_NO_G2526`. **Guardiano:** `npm run citta-stadio-2526` (percorso vero del club di casa + Salerno, Roma, club senza città, braccio rosso). `__CPM_CITTA2526` forza una città solo sul banco; `__CPM_FONDO1239` continua a forzare il fondale generico.
**Foto:** `foto-giro2526/salerno.jpg` (stadio con forma e capienza di quello di Salerno, giocato sul banco con le squadre di prova: giorno prima e dopo, tramonto, notte prima e dopo), `newcastle.jpg` (percorso vero, stessa sequenza).

**Controlli:** verdi mappa-unica, test:logic, fondale-2476, stadi-70, stadi-1239, campagna-notte-2480, leggero-2258, collina-2479, save-compat, career-critical, budget-1631 giorno/notte/pioggia (prima dell'ultimo ritocco all'ingrandimento), citta-stadio-2526. Rosso `citta-2508` per la parata (triangoli +2,5% contro +2%), che questo giro non tocca: segnalato al suo thread. Non girati: sentinelle, gate completo, telefono vero.

Dopo l'unione con la 7.999.711: budget-1631 di giorno rosso una volta (solo jsP90 119,5 ms contro 109,2) e verde alla ripetizione (81,5 ms); pioggia verde; triangoli e chiamate nei tetti.
