# Giro 3236 · PO-3463 — Nella sala stampa prima la domanda, poi la scena

Richiesta di Antonio, 27/12 14:31: «ottimizza le prestazioni di caricamento delle scene 3D, ci vuole un pò prima che compaiano». Il pezzo che riguarda
la conferenza prima della partita (giro 3235); vale per tutte le conferenze nella sala stampa 3D.

**Causa misurata** (percorso vero, «Gioca» su una partita importante, volti e abiti sul disco come nel gioco). La sala si costruiva tutta dentro il clic: il
foglio con domanda e risposte esisteva dopo 0,03 s ma si vedeva solo a stanza costruita e disegnata vuota (un disegno che nessuno vedeva, sotto l'attesa).

**Correzione** (`src/16`, `SalaStampa1187`)
- `_aPassi3236`: il foglio e la schermata d'attesa si disegnano subito, la stanza si costruisce dopo, in pezzi da 16 ms; la chiusura esiste dal primo pezzo.
- platea vera, corpo, maglia, tuta e figurina dell'eroe passano da `_pezzi1521`.
- `_velo3236`: niente disegno della stanza vuota; i programmi si chiedono in anticipo (3037), il primo disegno arriva a eroe vestito.
- Velo comune, contesto condiviso e regia non toccati. Rosso `__CPM_NO_G3236`.

**Prima e dopo** (banco, 384x758; sala = scena visibile)

| | prima | dopo |
|---|---|---|
| domanda e risposte a schermo, processore pieno | 1,3-1,5 s | 0,05-0,07 s |
| domanda e risposte a schermo, processore x4 | 2,0-2,5 s | 0,2-0,3 s |
| sala visibile, processore pieno | 4,2-4,7 s | 4,2-5,3 s |
| sala visibile, processore x4 | 7,0-8,0 s | 7,4-8,9 s |

La sala NON compare prima: stesso tempo o qualche decimo in piu'. Resta un fermo solo di circa 3 s, il primo disegno della sala completa: chi tocca in quel momento
aspetta la fine. Prima era diviso in due (0,8 + 2 s). E' in gran parte la scheda grafica simulata del banco: non confermato sul telefono.

**Provato e scartato:** primo disegno in 3, 6 o 25 pezzi (fermi da 1 a 1,8 s, ma la sala compariva 0,5-1 s dopo); attesa dei programmi prima di disegnare (+3 s).

**Guardiano** `npm run subito-3236` (circa 40 s, verde + rosso): giudica l'ordine dei fatti e non i tempi; confronta i pezzi della sala finita con quella costruita in
un colpo; chiude a sala a meta'. `--misura` per i soli tempi.

**Controlli:** prematch-3235, sala-1360, sala-1187, intervista-1309, interviste-211, conferenza-1577, conferenza-192, programmi-3037, mappa-unica, test:logic passano.
sala-1751 rosso anche sulla 774 senza questo giro (stesso valore 13,26). nero-2756: verde passa, il braccio rosso non cade su «ingresso-highlight», che questo giro non tocca.
memoria-2483: parte A 30 scene su 30 senza residui; parte B: dopo la 1ª partita scene vive 0, 137 MB; non arriva alla 2ª entro i 10 minuti del banco, la giudica il treno.
Non girati: 17 sentinelle, gate completo, telefono vero.
