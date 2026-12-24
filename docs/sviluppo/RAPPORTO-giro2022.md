# Giro 2022 · PO-2249 — il polsino dei guanti del portiere

**Cosa si vedeva.** Da vicino la fascia chiara sul polso del portiere aveva i bordi a denti e, dal lato interno, strappi scuri.

**Causa.** Nel modello avambraccio e mano sono due gusci separati che al polso si accavallano per circa 5 cm: la fascia era disegnata su tutti e due, e a ogni piega uno bucava l'altro.

**Correzione.** `_polso2022` (src/12, chiamata da `_imbottisci1792`): un anello di stoffa unico per mano (9 giri × 20 spicchi, 180 punti) dal bordo del polsino all'attacco della mano, misurato sul braccio; i pezzi del guanto vecchio che ci stanno sotto si tolgono e quelli al confine si stringono verso il centro, cosi' non bucano quando il polso si piega. Il disegno della fascia non cambia. Nessuno shader nuovo.

**Misura** (`npm run polsino-2022`, tre scene, 6 mani, 8 lati l'una): scarto medio del bordo dalla curva liscia 0,29 mm → 0,12 mm; dove il difetto era forte 0,48-0,53 → 0,13. La soglia di 0,5 volte il rosso e' stata scritta prima di misurare; la prima stesura della misura (salto a finestra, poi primo e ultimo punto della colonna) contava la curva della fascia e puntini isolati, e non separava: ora legge il tratto continuo piu' lungo.

Rosso: `__CPM_NO_G2022`. Verdi anche `guanti-1792` (con il suo rosso) e `mappa-unica`.

**Non girati:** gate completo, partita-vera, sentinelle, budget-1631 (al treno).

**Resta.** Quando il polso e' molto piegato si vede un piccolo scalino fra polsino e mano, come l'orlo di un guanto vero.

Foto: `giro2022-prima-dopo.jpg` (sopra prima, sotto dopo).
