# Giro 3032 (PO-3259): l'uomo che mancava in barriera

## Nota di versione
Nelle punizioni la barriera è al completo dal primo istante: prima un compagno poteva comparire in ritardo.

## Che cosa si vedeva
Partita vera `v603-16`, punizione al 29' subito dopo un gol: uno dei quattro uomini della barriera restava a centrocampo, a circa 40 m, per tutta
l'apertura della scena e poi compariva in barriera a schermo pieno. Centro della barriera a 7,9 m invece di 9,15 e 3,4 m fuori linea.

## Causa (misurata)
Chi, nel gioco fluido, stava correndo sul pallone (`_carry526`) resta fuori dal ciclo di reparto. La corsa non finiva allo stacco: nel fotogramma in cui tutti
vanno al loro posto quell'uomo veniva saltato.

## Correzione
`src/12`, prima della riga che salta gli uomini guidati da altri: all'apertura della scena (`hl_intro`, fotogramma dello stacco) la corsa di prima si chiude.
Rosso `__CPM_NO_G3032`, testimone `__CPM_G3032`. Esiti e probabilità non cambiano.

## Controlli
- `barriera-vera-439`: 5 punizioni in 5 partite vere, tutte a 9,15 m e sulla linea; il braccio rosso cade. Le partite che danno la punizione vengono per prime
  e girano due pagine per volta: sul runner con quattro la scena si leggeva due volte sole.
- Riparati, sbagliava la prova e non il gioco: `aereo-252` (la gi65 non passa più dalla consegna aerea, il rosso non poteva cadere: ora gi6),
  `presa-cross-1408` (la respinta coi pugni è a scelta del portiere: qui si giudica la presa), `esultanza-lenta-1560` (mezza definizione, il tetto di parete tagliava la scena),
  `muro-tocca-1863` (una scena non giudicata si rifà).
