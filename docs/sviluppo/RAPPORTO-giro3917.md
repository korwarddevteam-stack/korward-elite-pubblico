# Giro 3917 · PO-4144 · Fallo dell'eroe, l'arbitro arriva dal lato libero

**Richiesta** (Antonio, 27/12, citato dal coordinatore): «gli highlights secondo me sono ancora migliorabili»; il lavoro in corso e' trovare e correggere i difetti piu' visibili nelle partite vere.

**Difetto.** Partita vera, seme 663 hl 1, «Scivolata netta» finita in fallo: l'arbitro arrivava dalla parte di chi e' a terra e passava a 1,4 u dall'eroe per andare dall'altra.

**Causa.** Due. Partiva «da dietro il duello» rispetto a una camera che stava ancora girando. E il punto d'arrivo seguiva il verso del corpo dell'eroe, che si rialza e gira, invece della direzione della camera del contrasto.

**Correzione** (`src/12-three-match-view.jsx`, `_da17`, `_an17`, `_arb75`; spenta da `__CPM_NO_G3917`): partenza alle spalle del duello nell'inquadratura finale, gia' dal lato libero; punto d'arrivo legato alla direzione della camera; stesso lato anche col cartellino. La scena non dura di piu', nessuna ripresa nuova.

**Misura.** Da 0,3 a 2,6 s dell'esito, arbitro dalla parte di chi e' a terra: 2,15 s prima, 0 dopo. Distanza minima dall'eroe: 1,4 u prima, 2,23 dopo. Seme 659 hl 2: 0 s, 2,31 u.

**Guardiano.** `arbitro-lato-3917` (semi 663 e 659, verde + rosso).

**Verdi.** arbitro-1790, cartellino, fallo-1022, fallo-preso-2136, fallo-tattico-2112, difesa-persa-1975, contrasto-1978, contrasto-visto-3916, scivolata-parte-3802, arbitro-piazzati-2112, mappa-unica, test:logic.

**Rossi gia' prima** (rifatti sulla versione senza il giro, stesso esito): arbitro-2112 (gi131, arbitro fuori dal quadro), arbitro-pronto-3230, arbitro-braccio-2324 (gi31 non giudicata), arbitro-2682 (il braccio rosso non separa).

**Non girati.** Gate completo, partita-vera, career-critical.
