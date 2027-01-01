# Giro 4131 · PO-4358 · Il braccio teso dopo l'esultanza

**Richiesta.** Negli ultimi decimi di `promo-trenino.mp4` un giocatore fermo tende un braccio dritto in avanti e poi in alto: puo' essere frainteso come un saluto.

**Causa misurata.** Non e' il trenino. Finita l'esultanza parte l'abbraccio finale (giri 2676-2677) e l'eroe alza il pugno del braccio libero (`_pugno2677`, src/12). Il passaggio dal braccio lungo
il fianco al pugno alto era la linea retta fra le due pose: braccio disteso davanti a se' all'altezza della spalla, poi alto col gomito poco piegato (55-85 gradi) per 1,5-3 s. Succede dopo ogni
esultanza con l'abbraccio: fotogrammi col braccio solo disteso (30 al secondo) trenino 95, maglia sulla testa 91, bachata 48, maglia tolta 47, mani alle orecchie 47. Lo stesso gesto lo fa il secondo compagno.

**Correzione.** Il pugno passa chiuso davanti al petto (prima meta' del peso) e sale accanto al viso, gomito basso e piegato di 100-130 gradi. Se intanto la clip alza gia' le braccia al cielo (fine
dell'abbraccio) il pugno resta su e ci va insieme all'altro braccio. Nient'altro cambia. Rosso `__CPM_NO_G4131`.

**Misura dopo.** Zero fotogrammi sbagliati in tutte e cinque.

**Guardiano.** `npm run braccio-teso-4131` (circa 2 minuti, dieci film a passo fisso, verde e rosso; `CPM_SOLO`, `CPM_DETT=1`), nella riga di src/12 della mappa.

**Rifatti.** pugni-2981 verde, abbraccio-1279 verde. `abbraccio-2676` e `vita-2677` sono rossi, con gli stessi numeri anche sulla base 7c8305b4a senza questa modifica: nella scena gi78 seme 51 il
gruppo non si forma piu'. Non e' di questo giro e non e' stato riparato.
