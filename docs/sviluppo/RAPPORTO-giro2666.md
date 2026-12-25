# Giro 2666 · PO-2893 — Mani senza puntini scuri per chi porta la tuta

**Sintomo.** File di puntini scuri sul dorso della mano, sotto il polsino, di chi porta tuta o giacca (visti in zona mista).

**Causa misurata.** La maglia si disegna un filo avanti al corpo (`polygonOffset` -2/-6, KIT061). Lo scarto a pendenza cresce quando un triangolo si vede
di taglio: l'anello che chiude la manica lunga dentro il polso (giro 2014) e altri triangoli di taglio passavano davanti alla pelle. La geometria della mano
e' chiusa e i pesi dei vertici doppi sono uguali (verificato): non sono fessure. Far rientrare l'anello di 8 mm non bastava (provato e tolto).

**Correzione.** Chi ha la manica lunga tiene il solo scarto fisso (`polygonOffsetFactor=0`, src/12 in `_vesti573g`). Le maglie da gioco non cambiano.

**Misura** (stessa posa, con e senza maglia, 40 inquadrature): puntini 57 → 0.

**Guardiano** `npm run mani-pulite-2666`, rosso `__CPM_NO_G2666`.

**Girati, verdi:** mani-pulite-2666, maniche-2014, maniche-1799, manica-1843, abito-573, abito-581, mister-tuta, tuta-1106, tuta-876, panchina-2015,
zona-mista-2048, viso-zona-2665, mappa-unica. **Non girati:** gate, partita-vera, sentinelle, career-critical, spalle-146, pelle-240.
