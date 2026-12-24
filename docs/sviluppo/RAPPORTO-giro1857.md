# Giro 1857 / PO-2084: chi sbaglia il tiro atterra, non cade a scatto

**Nota di versione:** dopo un tiro sbagliato il giocatore atterra con naturalezza prima del gesto di delusione: niente più scatto verso il basso né piede sotto l'erba.

- **Richiesta** (Antonio, 23/12): «i tiri sbagliati li vede sempre un pò irreali e sbilenchi».
- **Misura:** 37 tiri fuori, scena per scena, passo di 33 ms, ossa del corpo disegnato. In 6 scene (gi0 azioni 0 e 1, gi4, gi69, gi85, gi103) il bacino calava di 0,20-0,30 u in un fotogramma e la punta finiva 3-4 cm sotto l'erba; dopo il colpo di testa calo di 0,09 u e punta a -6 cm.
- **Causa:** il gesto di delusione alza le gambe col bacino fermo, quindi il corpo viene abbassato fino a terra (giro 73). Se il gesto partiva col calcio ancora in saltello, la discesa entrava tutta nel primo fotogramma.
- **Correzione** (`src/12`, `_piedi77`): la discesa entra con la stessa curva della dissolvenza fra i due gesti (0,28 s) e col peso del gesto. Rosso `__CPM_NO_G1857`. Esito, volo del pallone e probabilità non cambiano.
- **Dopo:** calo massimo 0,05-0,08 u, punta mai sotto -0,013 u.
- **Guardiano:** `npm run atterra-1857` (tre scene, circa 1 minuto a braccio).
- **Video:** `/mnt/project-files/giri/giro1857/prima-dopo.mp4` (rallentato).
- **Visto, non toccato:** dopo la rovesciata il giocatore esce dal quadro subito dopo il calcio, l'atterraggio non si vede.
