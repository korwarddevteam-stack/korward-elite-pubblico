# Giro 2507 · PO-2734 — Al colloquio il viso del mister non è più sbiancato

Richiesta di Antonio: «migliora tutti i dettagli 3D».

**Difetto.** Nell'ufficio del mister il viso era quasi bianco, le mani rosa pallido e i capelli grigi celesti, con tutti gli allenatori guardati.

**Causa.** La taratura del viso (giro 1311) usava il primo piano del testimone di pelle-240, che inquadra la bocca: la parte del viso più in ombra sotto la luce dall'alto. Portata lì al colore giusto, fronte e guance andavano al bianco.

**Misura** (viso letto nel fotogramma che vede il giocatore contro il ritratto, CIE76, mediana di quattro volti): prima 22,9 · dopo 5,5.

**Correzione** (solo `src/16`): `UFF1311` D da [1,049 1,267 1,089] a [0,64 0,62 0,50]; `CORPO1879.ufficio` (mani e collo) [0,67 0,64 0,59]; `C2230.ufficio` (chioma) [0,50 0,66 0,76]. Provata su sei volti diversi, in uffici di club piccolo, medio e grande.

**Interruttore:** `__CPM_NO_G2507`. **Guardiano:** `npm run viso-ufficio-2507` (verde entro 9, rosso almeno 8 in più).

**Due guardiani vecchi cambiano metro.** `ufficio-862` e `ufficio-1311` misuravano la bocca e davano verde al viso sbiancato: ora leggono il viso a schermo (`visoSchermo`). Le soglie del verde non cambiano (12 e 7,5). In `ufficio-1311` il braccio rosso valeva 12,7 sul metro vecchio (soglia 10) e vale 8,6 sul nuovo: ora deve superare 7,5 e stare almeno 4 sopra il verde (che è 2,5).

**Controlli verdi:** viso-ufficio-2507, ufficio-862, -1169, -1258, -1311, -1771, -2416, pelle-1043, capelli-2230, mappa-unica. Non girati: gate completo, partita-vera, sentinelle, spalle-146, pelle-240.
