# Giro 3744 · PO-3971: «Guarda il sorteggio» trova lo studio pronto

**Trovato** dal robot: a inizio stagione, con una coppa europea, «Guarda il sorteggio» montava la scena dopo il tocco, circa 1,4 s.

**Correzione** (src/16, src/18). La scena si monta mentre il tasto è a schermo, con l'orologio fermo all'inizio; pronta, non disegna più finché non si apre. Usa solo un posto libero: non toglie niente alle altre scene. Rosso `__CPM_NO_G3744`.

**Guardiano** `npm run sorteggio-pronto-3744`, processore a metà, dal tocco alla scena visibile: prima 1,37 s, dopo 0,07 s. La cronologia parte dal tocco, le tre caselle si girano, chiusa la scena non resta niente in attesa.

**Verdi:** sorteggio-1021, sorteggio-vicino-2904, apertura-1343, apertura-3d-3341, apertura-stampa-3655, serata-scelta-3712, design-system, test:logic, mappa-unica. Telefono vero non misurato.
