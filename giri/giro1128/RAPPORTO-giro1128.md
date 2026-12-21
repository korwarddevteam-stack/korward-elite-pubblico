# Giro 1128 (PO-1359) — spot-266 rosso sul runner: strumento, non gioco

**Segnalato** (RAPPORTO-giro1133, sezione D): «verde: compagno incollato alla bandierina nella scena dopo (gi 64)».

## Misura
- Banco, da solo: verde 2/2, rosso 2/2 (come prima).
- Banco, 4 copie in parallelo: 1 su 4 verde rosso (gi64 `incollatiDopo: 1`).
- Sonda per fotogramma (CPU ×6): nella scena dopo la colla del battitore NON scrive mai sul battitore dell'angolo (#8); lui si allontana
  dalla bandierina col solo tempo di scena (in `hl_result` era gia' a 5,7 u). Sul runner conteso il tempo di scena di `hl_result` e dei
  900 ms di campionamento e' troppo poco: e' ancora entro 3 u. Nel gioco vero fra due scene ci sono minuti di gioco fluido in cui il
  motore riscrive i ventidue; nella catena (corner → mischia) restare vicino alla bandierina e' quello che fa un battitore vero.

## Correzione (solo strumento + testimone solo-collaudo)
- src/12: testimone `window.__CPM_COLLA1128 {n, chi}` nel ramo della colla del battitore (solo `_CPM_TEST`), nessun cambio di comportamento.
- spot-266.mjs: il giudice e' la COLLA sul battitore dell'angolo nella scena dopo (verde 0, rosso >= 1), a 12 fotogrammi e non a tempo
  di parete; la distanza dalla bandierina resta stampata come informazione. Nuovo «cieco» se il battitore non e' dichiarato.

## Risultato
- Da solo: verde colla 0/0, rosso 155 (gi126) e 3 (gi64). ✅
- 4 copie in parallelo: 4/4 ✅ (rosso 146-156 e 3).
- Rosso: `__CPM_NO_SPOT266` (invariato).
