# Giro 3334 · PO-3561 — Spogliatoio e riunione leggibili con ogni colore del club

**Difetto.** Con i club bianchi, gialli o neri alcune scritte dello spogliatoio sparivano: «UN SOLO CUORE» bianco su bianco, «SEMPRE INSIEME» grigio su grigio, il numero sulla targhetta dell'armadietto, il nome sul tappeto; sul televisore i pallini della formazione erano neri su verde scuro. Nella riunione il titolo «ANALISI AVVERSARIO» era bianco su bianco.

**Causa.** Il giro 3309 aveva corretto nome e sigla; queste scritte usavano un colore fisso.

**Correzione.** `_ink3334` (stessa regola del 3309): il colore resta se si legge, altrimenti bianco o quasi nero. Sul televisore i pallini hanno un bordo chiaro (scuro con i club chiari). Anche la sigla di riserva sul fondale della zona mista.

**Contrasto, prima → dopo** (soglia 3)

| | prima | dopo |
|---|---|---|
| targhetta, club bianco | 1,0 | 18,3 |
| titolo della lavagna video, club bianco | 1,0 | 18,3 |
| «UN SOLO CUORE», club bianco | 1,9 | 9,5 |
| «SEMPRE INSIEME», club bianco | 1,3 | 7,1 |
| nome sul tappeto, club giallo | 1,5 | oltre 3 |
| pallini in tv, club nero | 1,4 | 13,5 |

**Guardiano** `scritte-muri-3334` (quattro club, ~40 s), rosso `__CPM_NO_G3334`.

**Controlli verdi:** scritte-club-3309, spogliatoio-1177, riunione-2789, copie-1952, mappa-unica. **Rossi già sulla base 760**, con gli stessi punti: spogliatoio-2415 (B) e spogliatoio-1752 (B e C): misurano una scena vuota (1 disegno, 0 corpi). **Non girati:** gate, partita-vera, sentinelle (al treno).

**Aggiunta: i due controlli ciechi.** spogliatoio-2415 e spogliatoio-1752 aspettavano la fine del velo nero guardando la luce della foto; il velo di oggi è un disegno di stadio, già luminoso, e fotografavano quello. Ora chiedono al gioco (`_veloAttivo1029`). 2415 verde (differenze fra i livelli 30-70, prima 0,2). 1752: foto a posto (soffitto x2,3, armadi x1,2, ombra 9,8 contro 26,9), ma il punto D ora misura davvero ed è rosso in tre giri: disegno 91-103 ms contro 75-85 (+21%, tetto +17,6%), 79 chiamate contro 75. Causa non trovata; nessuna soglia toccata.
