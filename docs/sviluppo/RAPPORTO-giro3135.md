# Giro 3135 / PO-3362: il treno grande di notte riparte

**Nota di versione:** i controlli automatici della notte tornano a partire (nessun cambiamento nel gioco).

## Difetto
Nelle notti del 26/12 (corsa 51880765595) e del 27/12 (corsa 52037264022) il treno grande si è fermato nel «Piano» dopo circa un minuto con
`fatal: unable to read tree (<commit>)`, senza giocare nessun guardiano. `BLOCCO-RILASCI.json` è quindi rimasto fermo al 25/12.

## Causa (letta nei registri)
1. Il custode avvia il treno e subito dopo scrive su main il commit «Treno grande di notte: … partito» (6f29e645, 01:21:42Z).
2. Il treno aveva già scaricato il repository; `bersaglio` legge la punta di main dal remoto (`ls-remote`) e trova quel commit, più nuovo.
3. Lo scaricamento c'era solo quando esistono rami `lavoro/<numero>`: oggi non ce ne sono, quindi `git checkout` cerca un commit che manca.

## Correzione
`tools/trenino-317.mjs`, comando `bersaglio`: main si scarica sempre. Rosso `CPM_NO_G3135=1`.

## Prova
`npm run trenino-317`, controllo D10: due cloni, main avanza dopo il clone. Verde: il commit si apre. Braccio rosso interno: il commit manca.
Verdi anche `treno-330`, `notte-333`, `deploy-326`. `src/` non è toccato, quindi niente gate completo.
