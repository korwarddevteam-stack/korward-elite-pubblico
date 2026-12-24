# Giro 1791 · PO-2018 — Scarpini di colori diversi, senza il marchio del modello

Richiesta di Antonio (24/12): «migliora tutti i dettagli 3D».

**Prima**: tutti i giocatori avevano lo stesso scarpino bianco, con un baffo dorato sul fianco che ricorda un marchio vero (rischio per la pubblicazione sullo store).

**Dopo** (`giro1791-scarpini.jpg`)
- il baffo non c'è più; al suo posto un disegno nostro: tallone di un altro colore tagliato di sbieco, con un filetto, e suola col suo colore
- 11 combinazioni (rosso, arancio, giallo, nero, azzurro, rosa, verde acqua, bianco…), scelte dal solo numero di maglia: lo stesso giocatore ha gli stessi scarpini in partita, in premiazione e nelle altre scene
- senza numero (bambini, qualche compagno fuori partita): bianchi col tallone nero, senza baffo
- chi è in tuta o giacca tiene le scarpe di prima
- tutto nello shader già aggiunto dal 1790: nessuna trama, nessun triangolo e nessun disegno in più

**Controlli**
- nuovo `scarpe-1791` (10 corpi, uno alla volta): 6 tinte contro 1; punti dorati sugli scarpini bianchi 0% contro 11,45%. Verde e rosso (`__CPM_NO_G1791`) come attesi; aggiunto alla MAPPA
- verdi: scarpini-1745, arbitro-1790, pelle-1740, calze-2112, mappa-unica, check-src
- guardati a occhio premiazione, spogliatoio, autografi e festa
- NON girati: gate completo, partita-vera, sentinelle

**Limite**: due giocatori con lo stesso numero (uno per squadra) hanno gli stessi scarpini.
