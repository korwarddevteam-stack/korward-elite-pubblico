# Giro 3114 · PO-3341 — Festa nello spogliatoio: braccia del colore del viso

**Cosa vede il giocatore:** alla festa braccia, mani e ginocchia dei compagni e dell'eroe non sono piu' bianco-rosa accanto a un viso abbronzato.

**Causa.** Il fattore di colore del corpo della festa era stato misurato sui visi provvisori (come nel ritiro, giri 3073 e 3113) e schiariva troppo verde e blu.

**Correzione.** `CORPO1879.festa` (src/16): compagno da `[1.15, 1.25, 1.6]` a `[1.10, 0.96, 1.02]`, eroe da `[1.29, 1.30, 1.84]` a `[1.20, 1.02, 1.30]`. Viso e mister non cambiano. Rosso `__CPM_NO_G3114`.

**Misura** (distanza di colore fra viso e mani/avambracci, visi pronti): compagni 15 prima, 7 dopo (per persona 16/14/15/11 -> 7/7/7/3).

**Limiti.** I compagni sul fondo, in ombra, ora sono piu' lontani dal viso (in prova da 5 a circa 15): si vedono piccoli, e un fattore solo per ruolo non li tiene insieme a quelli davanti. L'eroe a testa bassa resta con le braccia un po' piu' chiare del viso in ombra.

**Guardiano.** `npm run festa-braccia-3114` (circa un minuto, verde <= 8, rosso >= 11), nella riga di src/16 della MAPPA.

**Girati:** festa-braccia-3114, visi-spogliatoio-2939, mappa-unica, check-src. **Non girati:** gate, partita-vera, sentinelle, pelle-240, gli altri controlli della festa (al treno).

Foto: `prima-dopo.jpg` (sopra prima, sotto dopo).
