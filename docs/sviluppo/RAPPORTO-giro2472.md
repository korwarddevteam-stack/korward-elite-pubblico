# Giro 2472 (PO-2699): niente buca i cartoncini

- Difetto: nelle coreografie d'ingresso il disegno era pieno di schegge. Bandierine e braccia dei tifosi passavano davanti ai cartoncini, fra un cartoncino e il vicino restavano fessure scure, il nero pieno sembrava un buco nella curva.
- Correzione: `buildFolla129` (src/11) abbassa chi sta dietro a un cartoncino, col ritardo del suo cartoncino (`uTe`/`uTs`, scritti da `_tess` e `_tick206` in src/12); cartoncino largo 0,76 invece di 0,62 e alto 1,20 invece di 0,96 verso il basso; un cartoncino nero prende luce.
- Costo: nessun disegno e nessun triangolo in piu'.
- Ritirata: `__CPM_NO_G2472`.
- Guardiano `npm run cartoncini-puliti-2472`, verde + rosso, su un ingresso vero di carriera: punti fuori colore 2,3% (rosso 11,5-12,5%, soglia 8), zona coperta 92,8% (rosso 67,8).
- Verdi: cartoncini-1732, coreo-piena-2402, derby-1736, folla-499, reazioni-2398, ingresso-2471, test:logic, mappa-unica; budget-1631 giorno e notte (solo braccio verde). Non girati: budget con la pioggia su questo commit, coreografie-244 intera, sentinelle, mappa intera: al treno.
