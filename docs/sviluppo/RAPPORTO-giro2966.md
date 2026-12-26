# Giro 2966 · PO-3193 · Il compagno calcia vicino alla porta, non di testa da 41 metri

**Nota di versione:** quando servi un compagno lontano dalla porta, chi conclude corre verso l'area e calcia col pallone sul piede: niente più colpi di testa in porta da metà campo.

**Richiesta (Antonio, 25/12):** «rivedere un po' le distanze e rendere più naturali le conclusioni.»

**Difetto (caccia-2543, 1 azione su 277: seme 910, azione 3).** Il compagno servito colpiva di testa verso la porta da circa 40 metri, a circa 40 u/s, e il portiere parava.
**Causa (src/12).** La corsa verso l'area del terzo uomo (giro 1892) valeva solo sulle azioni da gol; sull'occasione sprecata il pallone andava all'uomo dov'era.
**Correzione.** La stessa corsa vale anche sull'occasione sprecata se il terzo uomo è a oltre 26 m dalla porta. In più, quando si calcia da lontano, il pallone fa l'ultimo tratto fino al piede mentre l'uomo carica (0,26-0,42 s): prima partiva a 3 m da lui. Questo vale anche sui gol. Rosso `__CPM_NO_G2966`.
**Dopo:** calcio da 24 m, pallone a 0,8 u dall'uomo.

**Guardiano** `npm run testa-lontana-2966` (verde e rosso, circa 1 minuto).

**Esiti e probabilità non cambiano.**

**Video:** `giri/giro2966/prima-dopo.mp4`.
