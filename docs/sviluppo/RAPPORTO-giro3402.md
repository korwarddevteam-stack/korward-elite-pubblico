# Giro 3402 · PO-3629 — Il compagno vicino cede la strada all'eroe che parte

**Richiesta.** Gesti e preparazione più naturali negli highlights dell'eroe.

**Difetto.** Partita vera, seme 486 hl 7 «Dribbling sul fondo e cross»: l'eroe fa la finta da fermo, poi parte in corsa e un compagno a meno di 2 u gli passa attraverso il corpo.

**Causa.** La regola del 3255 allarga chi incrocia l'eroe solo dopo il calcio (e, dal 3379, dopo un dribbling riuscito): durante la costruzione dell'azione nessuno faceva spazio.

**Correzione.** `src/12`, blocco 3255: durante la costruzione, col pallone a terra e più vicino all'eroe che al compagno, il compagno entro 4,5 u e non ancora dietro di lui sta ad almeno 2 u di lato rispetto alla corsa dell'eroe. Se l'eroe è fermo sulla finta conta la corsa che sta per fare, così il compagno si scansa piano prima della partenza. Nessuna azione nuova, durata invariata. Rosso `__CPM_NO_G3402`.

**Misura dopo.** Distanza minima eroe-compagno fra 1,0 e 1,8 s: da 0,57-0,62 u a 1,29-1,66 u (4 giri). Una prima stesura dava 1,14-1,61: rilascio spostato da 1,3 a 1,9 u dietro l'eroe.

**Guardiano.** `npm run compagno-cede-3402` (verde almeno 1,2 u, rosso sotto 1,1 u).

**Verdi.** compagno-cede-3402 (4 su 4), compagno-largo-3379, giro-cross-2277, cross-corsa-3203, test:logic, fascia-dietro-3157, uno-due-1566, mappa-unica, dribbling-suo-3294, passaggio-piedi-3253, largo-eroe-3255. Sulla prima stesura anche finta-resta-3298.

**Non girati.** Gate completo, partita-vera, fasce-364, dribbling-226.
