# Giro 3044 · PO-3271 — l'animazione dei corpi calcola solo ciò che si muove

**Misura di partenza** (banco, CPU ×4, 384×758): negli highlight 46-58 ms di JS per fotogramma, 13 per i corpi, di cui 6-7 di mixer. La qualità ridotta toglie il 22% del disegno ma nulla al processore.

**Causa.** Ogni clip porta 225 tracce per corpo (75 ossa × posizione, rotazione, scala) e su ogni corpo ne sono accese 3-4. Le 75 di scala e 74 delle 75 di posizione valgono quanto l'osso a riposo (scarto massimo 0,002 cm), ma venivano interpolate, mescolate e confrontate a ogni fotogramma.

**Correzione (src/12, `_mixer3044`).** Fuori dal giro le tracce ferme in tutte le clip accese su quel corpo; il conto si rifà quando cambia l'insieme delle clip. Omero, clavicola e bacino restano sempre dentro (li spostano altre regole, giro 146). Oltre 30 u di distanza apparente restano fuori anche le dita (38 ossa, meno di due pixel), aggiornate un giro su dieci. Rosso `__CPM_NO_G3044`, solo dita `__CPM_NO_G3044D`.

**Dopo.** Tracce per giro 387 → 126 (−67%), nessuno scarto fra gli ossi lasciati fuori e il valore del giro intero (553.059 controlli). Tempo del mixer, stessa pagina a finestre alternate: 6,4 → 4,5 ms per fotogramma (gi14) prima di rimettere dentro omero, clavicola e bacino. Sul fotogramma intero sono circa 2 ms su 57: un guadagno vero ma piccolo.

**Guardiano** `npm run ossa-3044` (verde e rosso): conta le tracce, non il tempo.
