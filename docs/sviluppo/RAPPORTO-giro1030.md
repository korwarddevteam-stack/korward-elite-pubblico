# Giro 1030 (PO-1220) — revisione grafica delle schermate, lotto 1

## Misura di partenza
Griglia mobile (`tests/visual/griglia-mobile.mjs`, 412x915, Chromium headless, 14 schermate): overflow 0, testo sotto 10 px 0/2051, contrasto sotto soglia 0/2012 (esclusi per gradiente ed emoji: vedi REPORT). Il gioco ha **un solo tema** (scuro, dalla 7.947): non esiste un tema chiaro da fotografare.

## Difetto n.1 (impatto massimo): commento di codice stampato a schermo
In `src/18-career-app.jsx` (2 punti, righe ~7810 e ~8592, introdotto dal giro 1019) un `/* … */` stava come figlio JSX nudo: Babel lo rende come testo. Risultato sulla 7.999.381: la frase «/* nello stesso aggiornamento: la presentazione sotto non si scopre fra le due scene */» in cima a **ogni** schermata di carriera (Home, Stagione, Club, Carriera, Agente, Ufficio). Stessa classe della lezione 7.529.
- Correzione: `{/* … */}` nei due punti. Nessun'altra logica toccata.
- Foto prima/dopo: `docs/collaudo-grafico/g1030/lotto1-commento-prima-dopo.png`.
- Guardiano: `npm run commento-1030` (statico, ~3 s). Verde = 0 commenti nudi; sul sorgente vecchio trova 2; braccio rosso (iniezione di un commento nudo) trovato 1/1. Riga nella MAPPA su `src/`.

## Controlli
design-system verde · test:logic verde · save-compat 15/15 · griglia-mobile uscita 0 (stessi numeri). Memoria e fluidità: la modifica toglie due nodi di testo, nessun lavoro per fotogramma; non ho misura dedicata, non cambia il percorso di rendering. NON girati qui (toccano il treno): career-critical, mappa intera.

## Cosa NON cambia
GAME_VERSION, docs/governo, scene 3D.

## Aperto
- «Giornata 99 di 1» nella Prepartita: probabile artefatto della giornata iniettata dalla sonda, da verificare nel gioco vero.
- Censimento tasti < 44 px e contrasto su gradienti: lotto 2.
