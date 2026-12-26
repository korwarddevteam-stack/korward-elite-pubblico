# Giro 2829 / PO-3056 — Città riconoscibili anche fuori dalla parata

Richiesta di Antonio (26/12): «2/3 cose fondamentali ci devono essere per città». La parata è il giro 2828; qui ci sono le altre scene in cui si vede la città: pullman, aereo, autografi, ufficio e firma, presentazione, scuola calcio, scene della vita.

## Cosa cambia
- 19 monumenti in più nel panorama di 18 città italiane (`SEGNI2829`): sono le stesse forme della parata, dipinte sulla tela. Nessun triangolo e nessuna chiamata di disegno in più.
- I monumenti stanno entro circa otto gradi dal centro: il telefono in verticale ne mostra circa dieci per parte. Resta fuori Castel dell'Ovo (16,5°), che si vede solo nelle inquadrature larghe.
- Roma: Colosseo, San Pietro e Vittoriano insieme. Salerno: castello di Arechi, Stazione Marittima e campanile.
- Presentazione: la tela finiva sotto la cima dei colli alti, e a Salerno il castello non c'era (`_zoom2829`).
- Ufficio dei club grandi: la finestra mostrava solo lo stadio, ora c'è la città sopra. La sigla sullo stadio è scura se il colore del club è chiaro (era bianco su bianco).
- Tolta la striscia chiara fra le case sotto i monumenti, di notte.
- In parata questi segni non si dipingono: là i monumenti sono già in 3D e il panorama resta quello del 2828.

Le fonti dei monumenti sono quelle dei rapporti 2598 e 2828. Nessun monumento nuovo rispetto a quelli.

## Controlli
- Nuovo `npm run monumenti-2829`: almeno due segni per ognuna delle 27 città, visibili di giorno, al tramonto e di notte, non bruciati, meno di 400 ms per tela. Verde; rosso (`__CPM_NO_G2829`) con 60 prove fallite.
- Verdi sul codice finale, prima dell'unione con la 728: monumenti-2828, monumenti-2817, citta-2508 (Roma: ufficio, presentazione; Salerno: tutte le scene), citta-vita-2602, ufficio-2416, simbolo-stadio-2528, design-system, mappa-unica, audit-copyright (0).
- Ripetuti dopo l'unione con la 728, verdi: monumenti-2829, monumenti-2828, parata-pulita-2757, tifosi-parata-2830, citta-2508 (parata di Roma), design-system, mappa-unica.

## Non provato
Mappa intera, sentinelle, fluidità su un telefono vero.
