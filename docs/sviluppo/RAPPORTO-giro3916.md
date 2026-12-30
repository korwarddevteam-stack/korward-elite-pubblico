# Giro 3916 · PO-4143 · Nel contrasto la camera supera chi sta in mezzo

**Richiesta** (Antonio, 27/12, citato dal coordinatore): «gli highlights secondo me sono ancora migliorabili»; il lavoro in corso e' trovare e correggere i difetti piu' visibili nelle partite vere.

**Difetto.** Partita vera, seme 659 hl 2, «Scivolata netta» finita in fallo: un compagno e un avversario correvano accanto alla camera e coprivano la scivolata dell'eroe e la caduta dell'avversario.

**Causa.** La regola che libera la vista (1806/1978) spinge chi sta fra camera ed eroe verso il lato in cui si trova. La camera del contrasto stava girando verso lo stesso lato: il corpo restava nel corridoio e veniva spinto ancora, fino a 11 u/s.

**Correzione** (`src/12-three-match-view.jsx`, `_via1806`, spenta da `__CPM_NO_G3916`): solo nella camera del contrasto, se la camera gira verso il lato del corpo (oltre 1,5 u/s all'altezza del corpo) non lo si spinge. La camera lo supera, poi vale la regola di prima dall'altro lato. Portiere escluso.

**Misura.** Da 0,3 a 1,8 s dell'esito, contrasto coperto da un corpo: 0,89 s prima, 0,36 dopo (il resto cade nei primi decimi, a camera ancora lontana). Quale lato sceglie la camera dipende da dove stanno i corpi: la sonda fissa la partenza dei due.

**Guardiano.** `contrasto-visto-3916` (partita vera, verde + rosso).

**Verdi.** scivolata-slancio-3725, scivolata-parte-3802, contrasto-davanti-3722, compagno-prende-3645, vicino-riparte-3632, raddoppio-compagno-3769, vinto-libero-3724, continua-corsa-3831, raddoppio-quadro-3876, recupero-pallone-3640, murato-esce-3767, contrasto-camera-1280, vinto-quadro-3421, contrasto-1978, mappa-unica, test:logic.

**Non girati.** Gate completo, partita-vera, career-critical.
