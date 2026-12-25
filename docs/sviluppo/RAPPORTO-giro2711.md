# Giro 2711 (PO-2938) · Il gol di testa si fa in area

**Nota di versione:** i colpi di testa verso la porta si giocano sempre dentro l'area; prima potevano nascere dalla lunetta, a circa 20 metri.

- **Segnalato dal** controllo di realismo sulla 7.999.716 (foto 64, scena gi90).
- **Causa:** tredici scene con un colpo di testa a rete potevano nascere con x da 76, la linea dell'area è a 84.
- **Correzione** (`src/04`, rosso `__CPM_NO_G2711`): partenza fra 86 e 93. La probabilità di riuscita cambia al massimo di mezzo punto percentuale.
- **Guardiano:** `testa-area-2711`.
