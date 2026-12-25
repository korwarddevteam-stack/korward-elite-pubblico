# Giro 1636 — errore «texImage2D: Overload resolution failed» a ogni partita 3D: corretto

Segnalato dal thread delle carriere intere (Actions 51525136365): 11 volte sulla 7.999.676, mai sulla 670.

## Causa (misurata sul percorso vero, 7.999.678, testimone su texImage2D con pila)
Ultimo argomento della chiamata fallita: un Array, nel pre-partita. Pila: preparazione delle texture a pezzi (_texA720, src/12)
→ renderer.initTexture → setTexture2D. In three r128 initTexture carica SEMPRE come immagine piana; i riflessi del giro 1750
(riflessi1750, src/11) sono una CubeTexture di sei tele. Effetto: la chiamata fallisce, three la segna comunque come caricata e la lega
come immagine piana, quindi il cubo dei riflessi non sale piu' sulla scheda grafica quando il materiale lo usa.

## Correzione
Un punto solo: l'involucro di WebGLRenderer.initTexture (src/16, giro MF2) non anticipa le texture non piane (cubo, 3D, strati),
che salgono al primo disegno come prima del giro 720. Testimone __CPM_SALTA1636, rosso __CPM_NO_G1636.
Le immagini piane si preparano come prima. Non ho confrontato i pixel dei riflessi prima e dopo: ora il cubo sale come previsto dal 1750.

## Guardiano `npm run riflessi-1636`
Partita sul percorso vero fino al fischio. Verde: 0 chiamate fallite, 0 errori WebGLState, 2 cubi saltati. Rosso: 1 chiamata fallita
con un Array, nel pre-partita, e l'errore in console come nel rapporto delle carriere. Riga MAPPA src/16 e riga del file del guardiano.
mappa-unica verde, test:logic fail 0. Gate completo non girato.
