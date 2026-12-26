# Giro 2849 · PO-3076 — I compagni liberano la corsia del tiro

Richiesta di Antonio (25/12): «rivedere un po' le distanze e rendere più naturali le conclusioni».

**Visto** (partita vera, seme 834, secondo highlight). Un compagno stava fermo a un passo dall'eroe, in mezzo fra lui e la porta (0,17 u dalla linea eroe-porta), mentre l'eroe calciava.

**Causa.** Il compagno tornava sul punto che il motore gli assegna, anche se quel punto sta sulla linea del tiro.

**Correzione** (src/12). Nelle scene di tiro su azione, già nella lettura un compagno che sta fra l'eroe e la porta (meno di 2 u dalla linea, fino a 14 u) parte a 3,4 u di lato, dalla
parte dove si trova; dopo la scelta corre a tenere quella distanza fino al pallone partito. Chi riceve il passaggio o il cross non si tocca. Esito, pallone, portiere e avversari
non cambiano. Rosso `__CPM_NO_G2849`.

**Misura.** Distanza minima dalla linea fino al calcio: 0,17 u prima, 2,7 u dopo.

**Guardiano.** `npm run corsia-tiro-2849` (testimone `__CPM_G2849`). gi123 del quality gate: un rosso di apertura a banco carico, rifatto 6 volte da solo, sempre giusto.

**Nota di versione.** Quando calci, i compagni ti lasciano libera la corsia: nessuno resta più fermo fra te e la porta.
