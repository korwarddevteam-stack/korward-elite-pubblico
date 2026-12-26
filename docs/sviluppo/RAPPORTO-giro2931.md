# Giro 2931 · PO-3158 — Su cross e calci d'angolo non si colpisce più addosso al portiere

**Richiesta (Antonio, 25/12):** «Molto spesso i tiri sono ravvicinati al portiere e le conclusioni sono veramente poco naturali… rivedere un po' le distanze».

**Sintomo.** Partita col seme 879, sesta azione, calcio d'angolo: l'eroe colpiva di testa a 3,6 u dalla linea col portiere a 1,2 u, i due corpi uno dentro l'altro.

**Causa, misurata.** Su cross e angoli la scena nasce dove il motore vede l'eroe, fino a x 93, cioè fino a 5,6 u dalla porta (più il passo verso il pallone).
Negli altri colpi di testa misurati (15 su 17) si colpisce a circa 12,6 u dalla linea e a 9-10 u dal portiere.

**Correzione (src/04, `indietro2931`, rosso `__CPM_NO_G2931`).** Il punto della scena non passa più x 88,5: almeno 9,6 u dalla linea. L'esito e la percentuale di gol
continuano a leggere il punto del motore, come nel giro 2762: differenza misurata 0,000 su 1.200 azioni. Nessun sorteggio in più.

**Misura, stessa azione.** Eroe a 8,1 u dalla linea (prima 3,6), portiere a 5,1 u (prima 1,2), stesso esito e stesso voto.

**Guardiano:** `npm run testa-distanza-2931` (scene, probabilità e una partita vera, verde e rosso, circa 90 s). Il testimone `__CPM_CONT121` porta anche la distanza dal portiere (`gk`).

**Restano vicini per scelta:** le scene scritte a mano di angolo, rimbalzo, deviazione e tap-in.

**Nota di versione:** Su cross e calci d'angolo colpisci di testa da una distanza vera, senza il portiere addosso.
