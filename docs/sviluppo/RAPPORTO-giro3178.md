# Giro 3178 · PO-3405 — Riunione in cerchio: le mani dei compagni non saltano

**Difetto.** In piedi, prima di avviarsi, le mani dei compagni si spostavano di colpo di 28-37 cm in un fotogramma.
**Causa.** A regola piena la mano segue la coscia (giro 2442). Appena cominciava il rilascio quella correzione spariva tutta insieme e restava la posa calcolata da seduto.
**Correzione** (`src/16`, `_maniSu1884`): si sfuma la posa già corretta.
**Misura** (cambio di spostamento della mano fra due fotogrammi): 37 cm → 2,9 cm.
**Guardiano** `npm run mani-cerchio-3177`, punto B, rosso `__CPM_NO_G3178`. Prove: vedi RAPPORTO-giro3177.md.
