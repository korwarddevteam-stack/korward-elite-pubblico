# Giro 2401 (PO-2628): sul gol subito la curva avversaria aspetta il pallone

- Difetto: nelle scene difensive fallite il boato della curva avversaria, i coriandoli e il «GOL!» sui cartelloni partivano alla scelta, 1,2 s (gi133) e 1,9 s (gi44) prima che il pallone entrasse. Il tabellone invece aspettava gia' (7.999.85).
- Causa: `setWaveEvent` in `handleAction` (src/15), subito dopo la risoluzione.
- Correzione: l'onda parte nello stesso effetto che scrive il gol sul tabellone (`golSubito85Ref`). Misura: boato nello stesso istante del pallone in rete (scarto 0,05 s).
- Ritirata: `__CPM_NO_G2401`. Guardiano `npm run boato-2401`, verde + rosso.
- Verdi: ga-85, gol-subito-1708, gol-subito-2121, rete-nostra-1709, test:logic, mappa-unica. Sentinelle e mappa intera al treno.
