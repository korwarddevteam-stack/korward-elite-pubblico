# Giro 2848 · PO-3075 — Nessuno copre l'eroe mentre calcia

Richiesta di Antonio (25/12): «rendere più naturali le conclusioni».

**Visto** (partita vera, seme 816, primo highlight). Il marcatore superato inseguiva l'eroe esattamente sulla linea fra la camera e l'eroe: ne copriva il corpo per tutta la rincorsa e il calcio.

**Correzione** (src/12, regola dei corpi disegnati del giro 96a, finestra `_sp2845`). Fino al pallone partito un corpo senza gesto che sta fra camera ed eroe, fino a 8 u da lui, resta
ad almeno 1 u di lato da quella linea, dalla parte dove si trova già. Entra ed esce in rampa. La camera, il portiere, il pallone e l'esito non cambiano. Rosso `__CPM_NO_G2848`.

**Guardiano.** `npm run calcio-scoperto-2848` (testimone `__CPM_G2848`).

**Nota di versione.** Mentre calci il difensore che ti insegue non ti copre più: si vedono rincorsa, piede e pallone.
