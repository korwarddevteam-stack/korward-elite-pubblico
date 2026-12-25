# Giro 2694 · PO-2921 · boati diversi per stadio, casa e trasferta

Richiesta (25/12, parole del proprietario): «Migliora coreografie, tifosi con i tamburi. Audio, musica e suoni fighi».

**Prima.** Il boato del gol era lo stesso ovunque, 4,6 s: provincia o grande stadio, in casa o fuori. Un gol segnato in trasferta faceva esultare tutto lo stadio.

**Ora** (`src/09`, solo quando si conoscono gli spettatori):
- tre taglie: sotto 10.000, sotto 30.000, oltre. Cambiano brusio, forza e durata del boato;
- gol nostro in casa: boato con onda, seconda ondata e coda che si spegne;
- gol nostro in trasferta: geme lo stadio, esulta lontano il settore ospiti;
- gol subito in casa: gemito e qualche fischio; gol subito fuori: esulta lo stadio;
- senza numero di spettatori resta il boato di prima.
Nessun sorteggio: tutto dipende da taglia, lato e chi segna.

**Misure** (uscita audio vera registrata dal gioco, LUFS/dB): vedi `npm run boati-2694`. Brusio piccolo contro grande 5,9 dB; gol in trasferta 2,3 dB sotto quello in casa.

**Guardiano** `npm run boati-2694` (verde + rosso). Rosso `__CPM_NO_G2694`: boato unico di 4,6 s in ogni caso, sette controlli su dieci falliti come atteso. La durata si legge dai tempi programmati (`cx.log`), non dalla coda registrata, che ballava da un giro all'altro.

**Non verificato.** Non posso ascoltare: il giudizio sul suono è del proprietario, sui campioni.
