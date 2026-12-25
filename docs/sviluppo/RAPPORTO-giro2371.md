# Giri 2371-2372 · prove notturne della camera e pallone che cambia posto in vista

## 2371 · Voce nuova (PO-2598) — prove che non riconoscevano più il vecchio difetto (solo collaudo)
- `testa-consegna-1282`: sceglieva prima dello scatto di scena sotto il nero; ora lo aspetta.
- `stacchi-811` (`misura-811.mjs`): giri 1626 e 1231 spenti nei due bracci, il braccio A aspetta 2,4 s prima di scegliere.
- `quadro-1859`: la scena di allora tiene l'eroe in quadro anche senza la correzione (0 fotogrammi fuori, anche spegnendo i giri dal 1300 al 2400).
  La prova porta la camera di lato di 1,2 semiquadri nei due bracci (`__CPM_OST1859`, solo sotto cpmtest): verde 0 fuori, rosso 49.
- `cross-origine`: giudica solo i campioni prima della scelta.
- `salto-scena-1231`, braccio verde a CPU 6x da solo: 0 scoperti su 4 scene. Il braccio rosso non è stato rifatto (oltre 9 minuti).

## 2372 · Voce nuova (PO-2599) — nella presentazione il pallone cambia posto solo a schermo nero
- Misurato (`aperture-748`, partita vera): il colpo del giro 1565 cadeva a volte un fotogramma dopo la fine dello stacco: 25,5 u in vista.
- Ora aspetta il nero pieno; se è passato ne chiede uno (due al massimo), tetto 2,2 s, pallone fermo nell'attesa. Se la domanda finisce prima, va
  al suo posto nel primo fotogramma della scelta. Sotto i 6 fotogrammi al secondo resta il comportamento di prima.
- Rosso `__CPM_NO_G2372`, guardiano `velo-nero-2372` (provocato, `__CPM_OST2372`): verde 0 colpi fuori dal nero, rosso 3 su 3.
- Limiti: `origine-lenta-1565` (CPU 6x) balla già senza questo giro (3 rossi su 9; con il giro 2 su 9): in quei casi il pallone sta a 1,8 u d'altezza
  in scelta. Causa non trovata. Anche il suo braccio rosso una volta non è uscito rosso.
- `apertura-punto-1283`: col seme 13 non capitavano più aperture da giudicare (giro 2253); spento nei due bracci, verde 3 su 3 a 0 u, rosso 3 su 3
  oltre 8 u. Una corsa rossa su due non giudicata (0 aperture).
- Gate completo non girato: lo copre il treno.
