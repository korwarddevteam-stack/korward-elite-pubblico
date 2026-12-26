# Giro 2893 · PO-3120 · La tuta del club ha tasche, colletto alto e orlo elastico

**Difetto.** Mister ed eroe stanno in tuta in quasi tutte le scene fuori partita, ma la giacca sembrava una maglia con una riga in mezzo: niente tasche, colletto basso, cursore quasi invisibile, orlo liscio.

**Correzione** (`src/12`): dentro il motivo 9 dello shader della maglia, sulla posizione a riposo (`_DETT2893`, `_ZIP2091`, fascia del colletto): due tasche oblique con cerniera e filetto del colore del profilo,
colletto da 21 a 34 mm con filetto, cursore piu' grande, orlo elastico a coste di 36 mm. Nessun programma, trama o triangolo in piu'. Interruttore `__CPM_NO_G2893` (al caricamento).

**Guardiano** `npm run tuta-tasche-2893` (~30 s, verde e rosso): tasche 1059 e 1056 punti contro 0, filetto del colletto 526 contro 0, orlo sul 96 % delle colonne contro 0.

**Provati, verdi:** tuta-tasche-2893, mappa-unica, riga-tuta-2861, tuta-876, tuta-1106, mister-tuta, pantaloni-tuta-2858, pieghe-maniche-2860, zona-mista-2048, panchina-2015, colletto-1835, colletto-2088, scalette-2826,
stemma-righe-2455, stemma-1838, maglia-scene-2451, mani-pulite-2666. programmi-2194 rosso come prima (64 contro 68). tuta-2091 era gia' rosso: non girato.
**Non girati:** gate, partita-vera, sentinelle. Foto: `giro2893-prima-dopo.jpg`.
