# Giro 3324 · PO-3551 — scambio di maglia e abbraccio, terzo passaggio

Antonio 29/12 02:09 Roma: «Migliora l'abbraccio e lo scambio di maglia» (dopo la 3323 online).

## Misura (scena intera filmata da vicino, base 7.999.799, revisore cieco + verifica sui fotogrammi)
- La maglia indossata spariva in un fotogramma (t 3,27 → 3,30) e quella nuova compariva indossata di colpo (t 5,70).
- Nell'abbraccio le teste stavano viso contro viso (distanza 0,20).
- Non difetti: il nome «MAGLIA868» sul retro e' il nome del giocatore di prova del banco; i colori passano giusti.

## Correzioni (src/12)
- `_arma3324`/`_passo3324`/`_togli3324`: un piano orizzontale divide la maglia; sopra la maglia della squadra, sotto la canottiera
  (copia della stessa maglia sugli stessi ossi). Si arrotola verso l'alto nei 0,45 s prima di uscire dalla testa (fino alle ascelle),
  scende dalle braccia alzate all'orlo in 0,55 s dopo lo scambio. Il materiale clonato porta lo shader del kit (nome, numero, sponsor).
  `renderer.localClippingEnabled=true`.
- Abbraccio: spostamento di lato 0,07 → 0,10 (`_z1025`), mani un po' piu' dietro e piu' basse: teste 0,20 → 0,28.
- Rosso `__CPM_NO_G3324`.

## Controlli
- abbraccio-3323 verde (nuova voce M: 18 quote intermedie nello sfilare, 22 nell'infilare); rosso `CPM_ROSSO=3324` cade su M; rosso
  `CPM_ROSSO=1` cade.
- scambio-1031 verde, scambio-1025 verde (teste 0,277).
- Non girati: gate completo, partita-vera, braccia-1580.

## Resta (dal giudizio cieco)
- La maglia in mano e' un telo che pende fino agli stinchi e nel passaggio le due maglie si attraversano: passaggio poco leggibile.
- Filmati: /mnt/project-files/giri/3323/scambio-v3-tre4.mp4 e scambio-v3-lato.mp4 (online accanto al nuovo).
