# Giro 2026 (PO-2253) — Maglie a cerchi: strisce delle maniche dritte

**Difetto.** Sulle maglie a cerchi le strisce delle maniche facevano punte a zigzag e uno scalino sulla spalla.
**Causa.** Erano fette verticali (x costante) di una manica in discesa: tagliavano il braccio di sbieco. Cominciavano dentro la manica, non alla cucitura.
**Correzione** (src/12, solo testo dello shader della maglia). Strisce parallele all'orlo, sullo stesso piano del polsino; cominciano alla cucitura del giro manica; sopra il polsino cade l'altro colore. Cambiano solo le maglie a cerchi. Rosso `__CPM_NO_G2026`.
**Misura.** Quanto la striscia cambia quota lungo l'orlo: 4,90-5,05 cm → 0,74 cm.
**Guardiano.** `npm run cerchi-2026` (legge la regola dallo shader vero), verde e rosso provati.
**Verdi:** cerchi-2026, manica-1843, scritte-1742 e motivo-1531 coi loro rossi, polsino-1836, mappa-unica.
**Non girati:** gate, partita-vera, sentinelle, budget-1631.
