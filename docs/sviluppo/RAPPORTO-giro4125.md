# Giro 4125 / PO-4352 — coreografie nuove dei tifosi

Richiesta di Antonio 1/1/2027 00:52 UTC: «Crea anche altre nuove coreografie. Stupiscimi.»

## Cosa c'e'
- **cartone**: i cartoncini della curva fanno un film di 8 fotogrammi (tiro, rete, gol, sigla). Occasioni: finale, derby, europea, big. Mai sui telefoni lenti.
- **stelle**: BOCCIATA da Antonio 1/1 11:05 («non è chiara la coreografia»): fuori dal catalogo, codice fermo.
- **dedica**: solo per una storia (`storia4125`: 50/100... gol appena raggiunti, addio, ritorno), in casa e in carriera; frase nella lingua del club (`frase2945`).
- Il film scorre solo mentre la curva e' in quadro (`vedi4125`): nell'ingresso la curva si vede ~5 s e a tratti.

## Dove
src/11 (`tessere1732` modo `film`, `stelle4125`), src/12 (catalogo, `storia4125`, `_film4125`, `vedi4125`, scelta con `opz`), src/15 (prop `storia4125`).

## Controlli
- `npm run coreo-nuove-4125`: verde; `CPM_ROSSO=1` (= `__CPM_NO_G4125`) rosso con 6 motivi.
- `npm run mappa-unica` verde. Non girati: catena completa, treno (li fa il treno).
- Video per Antonio: project-files giri/4070-coreografie/*.mp4 (sonda `film-coreo-4125.mjs`).

## Aperto
- Approvate da Antonio 1/1 11:05: cartone e dedica. Frase della dedica stretta (196 su 256) per non finire tagliata sulla curva.
