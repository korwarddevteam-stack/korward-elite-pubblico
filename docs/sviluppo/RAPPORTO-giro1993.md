# Giro 1993 · PO-2220 — il bordo del colletto non fa piu' il gradino

**Difetto.** Davanti a destra il colletto aveva una tacca. **Causa (misurata):** i pesi della maglia attorno al collo saltano fra due punti vicini (clavicola destra da
0,02 a 0,41 in 13 gradi): appena le spalle si muovono un punto segue la spalla e quello accanto no.

**Correzione.** `_pesi1993` (src/11), una volta al caricamento: i pesi della fascia attorno alla scollatura diventano la media dei vicini, sfumata a zero 45 mm piu' in la'.
Costo circa 15 ms per il corpo a dettaglio pieno (misurato in node). Nessun triangolo e nessuno shader in piu'. Rosso `__CPM_NO_G1993`.

**Misura** (`npm run colletto-1993`): gradino mediano fra punti vicini 11,7 mm (13 corpi) → 5,4 mm (12 corpi); massimo 16,1 → 6,7. Nessuna fessura.

**Verdi:** colletto-1993 (verde e rosso), colletto-1817, colletto-1835, collo-1795, ritocchi-1990, stoffa-1741, manica-1843, mappa-unica.
**Non girati:** gate completo, partita-vera, sentinelle, budget-1631 (treno).

**Resta:** ai lati del collo si vede una striscia di pelle piu' chiara dentro il colletto (giro 1994).

Foto: `giro1993-prima-dopo.jpg` (sopra prima, sotto dopo).
