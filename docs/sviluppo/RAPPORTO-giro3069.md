# Giro 3069 · PO-3296 — chi chiude presto una scena non butta i volti

**Richiesta** (Antonio, 26/12): «Nelle scene 3D i volti devono essere già caricati!» e «occhio ai tempi di caricamento delle scene 3D».

**Causa misurata.** Infermeria aperta col disco delle teste vuoto e chiusa dopo 2,5 s, processore x5, pulizia della memoria forzata: i corpi della scena chiusa
escono dalla memoria e i loro turni si saltano. 0 volti su 2 salvati (in una corsa su tre 2 su 2, quando la pulizia arriva più tardi). Alla riapertura si cuoce
tutto da capo. Il volto già in cottura si salvava anche prima.

**Correzione** (src/16, `_R3069`, `_nota3069`, `_giro3069`). Ogni volto chiesto da una scena fuori partita si segna, coi corpi per riferimento debole. Se i corpi
spariscono prima della cottura, il volto si prepara per la via del giro 2356: a turno libero, sul disco, niente in memoria. Al massimo 8 per volta, i più grandi
nel quadro. Mai in partita; «Simula» li ferma come le altre teste della Home (tranne quelle delle persone della carriera, giro 3016). Rosso `__CPM_NO_G3069`.

| Infermeria, processore x5 | prima | dopo |
|---|---|---|
| volti salvati dopo la chiusura | 0/2 · 0/2 · 2/2 | 2/2 · 2/2 · 2/2 |
| riapertura | 16,6 · 16,1 · 9,1 s | 8,5 · 8,9 · 8,6 s |

Tempi del banco (disegno software), non di un telefono: vale il confronto. Matrimonio: nessuna differenza misurabile, chiuso a 4 s aveva chiesto un volto solo.

**Guardiano** `npm run volti-chiusa-3069` (~40 s, verde + rosso): volti sul disco e non in memoria, scena chiusa non trattenuta, riapertura senza cotture, tetto di 8 e
niente in partita. Verdi anche mappa-unica, volti-casa-3013, volti-nuova-3017, casa-2356, cottura-2170, teste-502, volti-parata-2716.
**Non girati:** gate, partita-vera, sentinelle, memoria-275, memoria-2483.

**Limite.** Chi chiude prima che i corpi nascano (scena ancora nel primo caricamento) non ha chiesto nessun volto: non c'è niente da riprendere.
