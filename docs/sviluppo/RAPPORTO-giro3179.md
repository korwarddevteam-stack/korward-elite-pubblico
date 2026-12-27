# Giro 3179 · PO-3406 — Spogliatoio: al primo passo il corpo non scatta

**Difetto.** Quando l'eroe o un compagno comincia a camminare, mani e piedi si spostavano di colpo: 8 cm la mano dell'eroe, 28 cm il piede di un compagno.
**Causa.** La dissolvenza verso la posa in piedi dura 0,5 s e la camminata parte prima che finisca: la dissolvenza nuova rimetteva la posa in piedi a peso pieno in un fotogramma.
**Correzione** (`src/16`, `suona` dello spogliatoio e della festa): ogni clip ancora in scena sfuma dal peso che ha davvero.
**Misura.** Mano dell'eroe 7,95 → 1,97 cm. Il salto di 28 cm del compagno non c'è più.
**Guardiano** `npm run primo-passo-3179` (~30 s), rosso `__CPM_NO_G3179`. Prove: vedi RAPPORTO-giro3177.md.
**Resta:** nel cerchio, durante i passi dei compagni, polpaccio e piede cambiano ancora di 10-16 cm in un fotogramma in qualche appoggio.
