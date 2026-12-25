# Giro 2715 · PO-2942 — Autografi: ogni tifoso con la sua faccia fin dall'inizio

**Cosa vede il giocatore.** Agli autografi i tifosi hanno il loro viso da subito. Prima diversi comparivano con lo stesso viso provvisorio e lo cambiavano in vista, a volte anche nella foto ricordo.

**Causa.** Le nove teste (eroe e otto tifosi) si cuocevano solo a scena montata. Il velo aspetta al massimo 10 secondi: passato il tetto la scena si apre con le teste del pacchetto.

**Correzione.** Chi sarà alla scena si sa prima (seme = club, gradino, stagione, nome). A `VICINO2715` = 6 punti dal gradino di popolarità la carriera, ferma sulla Home, fa cuocere le teste e le lascia sul disco (stessa via del giro 2356: non restano in memoria). A gradino raggiunto le chiede per la scena. Mai in partita. `semeAut2715`, `sceltaTifosi2715`, `prossimoAut2715`, `scaldaAutografi2715` in src/16, effetto in src/18. Rosso `__CPM_NO_G2715`.

**Misura** (carriera vera, banco): a velo alzato corpi senza la loro testa 6 su 9 → 0; tempo sotto il velo 11,8 → 7,2 s.

**Limite.** Se la popolarità salta più di 6 punti in una volta, o il telefono non ha il disco del browser, si torna al comportamento di prima.

**Guardiano** `npm run volti-autografi-2715` (~25 s, verde e rosso insieme).

**Girati:** volti-autografi-2715, mappa-unica, autografi-gemelli-2621, autografi-1719, autografi-883, autografi-1023, viso-intero-2622, casa-2356, toast-scena-1307. **Non girati:** gate, partita-vera, sentinelle, career-critical.

![prima e dopo](giro2715-prima-dopo.jpg)
