# Giro 2539 · PO-2766 · Al volo il pallone ricade sul piede

**Nota di versione:** nel tiro al volo il pallone ricade sul piede al momento del calcio, non resta più sospeso davanti alla gamba.

- **Segnalazione** (prova da giocatore del 25/12, gi88 seme 45): la volée partiva col pallone fermo.
- **Misura** (film a passo fisso, corpi accesi, gi88 e gi9): il pallone scendeva all'altezza del piede in 0,2 s e lì aspettava 0,73 s mentre la gamba caricava.
- **Causa:** l'attesa del contatto avvicinava la quota con un guadagno per fotogramma, senza legame col momento del calcio.
- **Correzione** (`src/12`, rosso `__CPM_NO_G2539`): la quota segue una parabola che dura quanto il caricamento e arriva sul piede al calcio. Spostamento di lato, velocità del tiro ed esito non cambiano.
- **Dopo:** 0,07 s all'altezza del piede prima del calcio; distanza dal piede al colpo 0,42 u (prima 0,45).
- **Guardiano:** `npm run volee-cade-2539` (verde al massimo 0,3 s, rosso almeno 0,45 s).
- **Fuori ambito:** cross che arrivano da lontano (volo del giro 274) e rovesciata.
