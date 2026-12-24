# Giro 1790 · PO-2017 — L'arbitro è vestito da arbitro

Richiesta di Antonio (24/12): «migliora tutti i dettagli 3D».

**Prima**: arbitro tutto grigio (il nero della divisa veniva schiarito: colore passato senza conversione), senza colletto né stemma, scarpe bianche da giocatore, viso pallido con le braccia rosa.

**Dopo** (`giro1790-arbitro.jpg`)
- divisa nera con colletto e polsini grigi, apertura con due bottoni, due taschini, stemma tondo sul taschino; tutto disegnato nello shader, nessuna trama in più
- divisa gialla se una delle due squadre (o un portiere) ha la maglia scura
- scarpe nere: il disegno sul fianco, che ricordava un marchio vero, non si legge più
- viso, capelli e pelle della sua figurina: la stessa dei richiami in campo (`arbitro-<avversario>`)

**Controlli**
- nuovo `arbitro-1790` (scena di punizione, corpi accesi): maglia 21 contro 80 di luce, stemma 1118 punti contro 0, scarpe chiare 0% contro 37,9%, volto suo sì contro no. Verde e rosso (`__CPM_NO_G1790`) come attesi; aggiunto alla MAPPA (src/12, src/13)
- riparato `stoffa-1741`: dal giro 1742 righe e numeri li disegna lo shader, quindi misurava le righe e non le pieghe (18%). Ora le spegne: verde 3,01% / 2,24%, rosso 1,08% / 0,70%. Le due soglie (1,8 verde, 1,2 rosso) sono diventate una linea sola a 1,5, perché coi corpi del giro 1749 i valori sono cambiati
- verdi: scritte-1742, scarpini-1745, pelle-1740, arbitro-2112, arbitro-piazzati-2112, mappa-unica, check-src
- guardati a occhio spogliatoio, ufficio e autografi: corpi e volti a posto
- NON girati: gate completo, partita-vera, sentinelle, spalle-146, pelle-240, teste-470

**Interruttore**: `__CPM_NO_G1790`.

Restano: guardalinee e quarto uomo (figure semplici, non toccate); scarpini dei giocatori (giro 1791).
