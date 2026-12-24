# Giro 1749 · PO-1976: maglia e pantaloncini dei compagni e degli avversari da vicino

**Difetto:** nei corpi alleggeriti (lod1 e lod2) c'erano buchi nella maglia, orli a brandelli, fodera e pelle che spuntavano, chiazze su gomiti e ginocchia. Il file alleggerito era stato ridotto senza rispettare i tagli della trama.

**Correzione:** lod1 e lod2 sono rifatti dal corpo intero (lod0) con `tools/corpi-1749/rifai.sh <originali> <uscita>` (deterministico: due corse, stessi file). Nel gioco `_accorcia1749` (src/11) accorcia la coscia sotto il pantaloncino; le riparazioni del giro 1745 si saltano sui file gia' chiusi.

| | prima | dopo |
|---|---|---|
| orli strappati lod1 / lod2 | 29,7 m / 15,0 m | 0 / 0 |
| triangoli lod1 / lod2 | vedi file vecchi | 12.026 / 4.185 |
| peso dei tre file | 11,70 MB | 11,60 MB |

**Va unito insieme ai modelli:** ramo `claude/project-thread-gemvnl` di korward-elite-asset. Il codice funziona anche coi file vecchi.

**Guardiano:** `npm run maglia-1749` (statico sui file; rosso `CPM_ROSSO=1`). Rosso del codice: `__CPM_NO_G1749`.

**Girati sui file nuovi, verde e rosso:** maglia-1749, lod-testa-1749, pelle-1740, visi-1746, mani-1747, scarpini-1745, fascia-1748, stoffa-1741, scritte-1742, piedi-1744 (rosso una volta con altre cinque prove insieme, verde da solo), mento-1107, teste-470 (solo braccio verde, 0 prove fallite).

**Da sapere:** capelli-1029 e' rosso anche prima del giro 1740 (il suo braccio rosso non si accende). pelle-240 passa nel gioco; il braccio rosso630 sta sul filo della soglia (11,8 contro 12; prima 12,1).

**Non giudicato:** spalle-146 (non finisce in 10 minuti nella sessione). **Non girati:** gate, partita-vera, sentinelle.
