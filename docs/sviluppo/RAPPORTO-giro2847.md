# Giro 2847 · PO-3074 — Il tiro parte forte e rallenta

Richiesta di Antonio (25/12): «rendere più naturali le conclusioni».

**Misura.** Partite vere, velocità del pallone sullo schermo. Di piede: da 15,6 a 21,3 u/s (seme 816, primo highlight), da 19,0 a 23,5 (seme 821, terzo). Di testa: da 8 a 12.
Il pallone accelerava in volo, al contrario di un pallone vero.

**Causa.** Il volo è a passo costante nel tempo dell'azione, ma il rallentatore dell'esito risale da 0,28 a 1 in 1,6 s proprio mentre il pallone vola.

**Correzione** (src/12, dove si calcola la strada fatta `_au`). Su tiro, testa, rigore e punizione diretta dell'eroe la strada è anticipata: `u·(1+q·(1−u))`, con q scelto al calcio
in base a quanto il rallentatore risalirà durante il volo (fra 0,05 e 0,45). Durata, bersaglio, quota d'arrivo ed esito restano uguali. Esclusi: tiri murati, intercettati e deviati, cross e passaggi.
Rosso `__CPM_NO_G2847`, testimone `__CPM_G2847`.

**Dopo.** Di piede da 19,6 a 16,8 e da 22,6 a 19,3 u/s, stessa durata (0,79 e 0,63 s).

**Guardiano.** `npm run tiro-parte-forte-2847` (verde e rosso sulle stesse due azioni).

**Nota di versione.** Il tiro parte forte e rallenta in volo, come un pallone vero.
