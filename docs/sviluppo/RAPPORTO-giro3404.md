# Giro 3404 · PO-3631 — «Conclusione di prima»: il pallone non fa più il saltello da solo

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili»; «la preparazione dei gesti in generale».

**Difetto.** Partite vere, semi 489 e 490, settima azione: l'eroe ha già il pallone fra i piedi. Appena si sceglie il tiro il pallone salta in avanti a 0,57 u da terra, prima che l'eroe lo tocchi.

**Causa.** La costruzione comincia col lancio del compagno verso un punto 2,6 u più avanti. La regola che salta i tratti già avvenuti ha la soglia a 2,4 u, quindi il lancio veniva rigiocato partendo dai piedi dell'eroe.

**Correzione** (src/12, rosso `__CPM_NO_G3404`). Se il pallone è basso ed entro 1,2 u dall'eroe, il tratto del lancio diventa una conduzione dell'eroe: stessa corsa e stessa durata. La conduzione parte dal punto dove sta il pallone anche quando è proprio sotto il corpo (prima scattava avanti di 0,7 u).

**Misura dopo** (seme 490 hl 7, primi 0,45 s, tre volte uguale). Quota massima 0,22 u contro 0,57; passo più lungo fra due fotogrammi 0,30 u.

**Resta.** Il tiro parte ancora dopo circa 1,7 s, con circa mezzo secondo in cui l'eroe quasi si ferma prima di calciare: non è curato qui.

**Guardiano.** `npm run pallone-piede-3404` (verde e rosso, ~60 s).

**Verdi.** pallone-piede-3404, tocchi-corsa-3200, calcio-attende-3403, tiro-diretto-2542, finta-resta-3298, largo-eroe-3255, passaggio-piedi-3253, finte-ferme-3375, dribbling-suo-3294, test:logic, mappa-unica.

**Non girati.** Gate completo, partita-vera.
