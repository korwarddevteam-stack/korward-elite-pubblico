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

## Passaggio di mano (seconda parte)
- Misura: nel passaggio le mani dei due restavano a 7-12 cm al centro e le due maglie si attraversavano (corsie 0,18 m).
- `_passa3324` (src/12): ognuno tiene la sua maglia nella destra poco sotto il petto, la porge; l'altro la prende con la sinistra. Le due prese viaggiano su due corsie (±0,09 di quota), le quattro mani seguono con IK. Le mani scendono piano dopo la «via» perche' la stoffa abbia il tempo di cadere.
- Numeri: corsie min 0,281 m (rosso 0,183); scambio-1031 pende 0,399 (soglia 0,30), salto mani 3,67 u/s (tetto 4).
- Guardiano abbraccio-3323 voce C (corsie >= 0,25), cade col rosso CPM_ROSSO=3324 (__CPM_NO_G3324).
- Verdi: abbraccio-3323 (+ i due rossi), scambio-1025, scambio-1031, maglia-868, braccia-1580. Non girati: gate completo, partita-vera, abbraccio-1279.
