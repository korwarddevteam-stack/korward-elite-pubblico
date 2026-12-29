# Presidenti con volti e corpi diversi
Voce nuova: ogni club ha il suo presidente (Antonio, 29/12/2026: «Il presidente delle squadre non deve avere sempre lo stesso volto, a volte è un po' cicciottello, a volte è magro slanciato»).

- Causa: per 252 club c'erano 5 ritratti e, in 3D, un corpo solo (1,79 m).
- Ora 32 ritratti (`tools/ritratti/presidenti.py`, inventati, ricavati dai nostri) in cinque tipi: cicciottello, robusto, normale, minuto, slanciato (`PRES_TIPI`, src/01). Il presidente si ricava dal club: niente campi nuovi nel salvataggio, mai due uguali nello stesso campionato, la Primavera ha quello della prima squadra.
- Il corpo segue il ritratto (`CORPI_PRES`, `panciaPres`, src/16) in firma, cena/auguri/grazie e spogliatoio: 1,73-1,88 m, giro vita diverso, abito e felpa compresi.
- Capelli grigi: con le luci di cena e spogliatoio uscivano celesti (distanza dal ritratto 10-18), corretti (`GRIGIO32`).
- Costo: 20-40 ms sul banco e 0,25 MB per il busto; volti già cotti come gli altri (32 file nel repo degli asset, ramo claude/project-thread-qnyvfq: da unire insieme).
- Guardiano `presidenti-volti` (verde + rosso `__CPM_NO_PRES32`); aggiornati `presidente-cena-3131` e `presidente-club-2620`.
- Un ritratto nuovo: riga in presidenti.py e in PRES_TIPI, poi teste-470-figurine.py, volti-488.py, visi-491.py --da 1001, visi-493.py, indice-volti.mjs, volti-pronti-3396.mjs.
- Limite: 32 presidenti per 252 club, quindi lo stesso viso torna in campionati diversi.
