# Giro 3113 · PO-3340 — Ritiro al tramonto: mani e braccia del colore del viso

**Cosa vede il giocatore:** nel ritiro al tramonto mani e braccia dei compagni non sono piu' scure e arancioni accanto al viso.

**Causa.** La stessa del giro 3073 (di giorno): il fattore di colore del corpo della scena era stato misurato sui visi provvisori. Coi visi veri, ora gia' pronti all'apertura, il corpo restava indietro.

**Correzione.** `CORPO1879['ritiro-dusk'].tutti` (src/16): da `[0.65, 0.74, 0.61]` a `[0.77, 1.00, 0.98]`. Il viso non cambia. Rosso `__CPM_NO_G3113`.

**Misura** (distanza di colore fra viso e mani/avambracci, mediana per persona, visi pronti):

| | prima | dopo |
|---|---|---|
| piu' scuri | 9 (9, 6, 10) | 4 (4, 5, 3) |
| piu' chiari | 10 (10, 10) | 6 (3, 6) |

**Guardiano.** `npm run ritiro-viso-3073` ora giudica giorno e tramonto, verde e rosso; `CPM_ORE=day|dusk` per un'ora sola. Soglie invariate.

**Altre scene rimisurate:** spot e autografi a posto; scuola 10 (al limite); festa: braccia dell'eroe 15 e dei compagni 13, da guardare in un giro a parte.

**Girati:** ritiro-viso-3073 (le due ore, in due corse separate), viso-braccia-1879, mappa-unica, check-src. **Non girati:** gate, partita-vera, sentinelle, spalle-146, pelle-240 (al treno).

Foto: `prima-dopo.jpg` (sopra prima, sotto dopo).
