# Giro 2891 · PO-3118 · Camice del medico e polo del fisioterapista disegnati dritti

**Difetto (misurato sul petto, vista dritta).** Croce rossa storta (braccio alto e basso sfalsati di 8-10 punti, larga 0,57 volte l'altezza), polo senza colletto e con l'abbottonatura a puntini,
rosso sfrangiato sulle spalle, camice senza risvolti veri e tasche deformate.

**Causa.** Il disegno usava l'angolo attorno al busto, che verso il collo si stringe; la trama era a 512.

**Correzione** (`src/12`, `strati1902` + `_giaccaTex573`): stesso metodo della giacca (giro 2890), sul piano del petto e a 1024. Camice con risvolti, colletto azzurro, bottoni, due tasche e taschino con le penne;
polo con colletto a due punte, abbottonatura e riga sul fianco. Croce dritta. Interruttore `__CPM_NO_G2891`.

**Dopo.** Sfalsamento della croce 0-0,1 punti, forma 1,00-1,02.

**Guardiano** `npm run camice-polo-2891` (~15 s, verde e rosso). `giacca-chiusura-2857` e `cuciture-abiti-2856` giudicano il disegno di allora (interruttore spento li' dentro, soglie invariate).

**Provati, verdi:** camice-polo-2891, giacca-risvolti-2890, giacca-chiusura-2857, cuciture-abiti-2856, camice-2717, giubbotto-cucitura-2854, mani-pulite-2666, maniche-2014, pieghe-maniche-2860, capelli-medico-2853,
stemma-righe-2455, abito-581, infermeria-1183, infermeria-pelle-2506, mappa-unica. programmi-2194 rosso come prima (64 contro 68).
**Non girati:** gate, partita-vera, sentinelle. Nelle scene di oggi medico e fisioterapista si vedono di lato: il davanti si vede poco. Foto: `giro2891-prima-dopo.jpg`.
