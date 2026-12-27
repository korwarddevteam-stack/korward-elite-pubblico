# Giri 3059-3061 · PO-3286-3288 — Rossi fuori dal 3D in partita: prima passata

**Domanda (coordinatore, 26/12):** rifare i rossi del 25/12 fuori dal 3D in partita, dire se sbaglia il gioco o la prova, correggere.
L'elenco `BLOCCO-RILASCI.json` ha 225 rossi; 70 sono di questa parte. 63 girano su GitHub (corsa 52004003377), 7 sono stati rifatti sul banco.

**Sbagliava il gioco (3061).** Riunione tecnica (`riunione-2789`): dal giro 2977 (omero della lunghezza giusta) il gomito di chi accompagna le parole
arrivava a 71 mm dal vice (soglia 80, prima 96). Ora sta sotto la spalla: 114 mm. Rosso `__CPM_NO_G3061`.

**Sbagliava la prova.**
- `estratti-809`: elenco delle sonde che estraggono pezzi di gioco non aggiornato; ora riconosce da solo le letture per nome.
- `attese-543`: 18 prove di carriera leggevano il salvataggio dopo un'attesa fissa; ora aspettano la scrittura. Il riconoscitore accetta le funzioni di una riga.
- `tasti-747` / `testi-1782`: cercava «La fascia» con l'emoji, tolta dalla grafica nuova.
- `trenino-317`: pretendeva che la riga di src/16 fosse piu' corta di quella di src/18; ora chiede che ne lasci fuori.
- `post-1576` (3060): dal giro 2758 il post sta in «Da decidere» e l'avviso non esce piu'. I casi vecchi restano col 2758 spento, il caso nuovo giudica la Home com'e'.
- `campo2d-2198` (3060): dopo il primo braccio la partita poteva essere in una scena 3D e la tela non c'era; ora si aspetta che il campo torni.
- `parata-legibility`: usa la tabella delle frasi vera del gioco.

**Gia' verdi sulla versione attuale:** `licenze-184`, `rilascio-312`.
**Lasciato rosso:** `senza-scipy-776`: i file delle teste 3D sono stati ritoccati da strumenti successivi (occhi, capelli, ciglia, nuca) e la ricetta
di partenza non li rifa' piu' identici. Riguarda gli strumenti, non il gioco.
**Non eseguibili (da prima):** due prove in `archivio/` a cui manca `archivio/lib/harness.mjs`.

**Controlli girati, verdi:** tutti quelli nominati sopra, `estate-2950`, `doppio-1935`, `mappa-unica` e le prove di carriera toccate (`misura-2593` e `naz-vero-2437` non rifatte).
`estate-2950` era rossa con tre prove insieme sul banco, verde da sola. **Non girati:** gate completo, partita-vera, mappa intera.
