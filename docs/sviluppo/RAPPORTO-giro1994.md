# Giro 1994 · PO-2221 — niente striscia di pelle chiara ai lati del collo

**Difetto.** Dentro il colletto, ai due lati del collo, una striscia di pelle piu' chiara col bordo netto. **Causa (misurata):** non e' la trama e non e' la cima del petto
(provato cambiandole il colore: la striscia non si muove). E' la pelle che dal collo scende verso la spalla: guarda in su, quindi prendeva tutta la luce del cielo pur stando nel colletto.

**Correzione.** In `_collo1740` (src/11), una volta al caricamento: da 5 cm sopra il bordo del colletto in giu' la direzione per la luce si raddrizza come quella del collo.
Nessun punto spostato, nessuno shader in piu'. Rosso `__CPM_NO_G1994`.

**Misura** (`npm run collo-luce-1994`): luce ai lati rispetto al davanti del collo 1,25 (13 corpi) → 1,03 (11 corpi).

**Verdi:** collo-luce-1994 (verde e rosso), collo-1795, colletto-1817, mappa-unica. **Non giudicato qui:** pelle-240 (oltre 7 minuti, fermato dal tempo).
**Non girati:** gate completo, partita-vera, sentinelle (treno).

Foto: `giro1994-prima-dopo.jpg` (sopra prima, sotto dopo).
