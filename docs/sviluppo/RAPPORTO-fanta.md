# Rapporto: i tifosi e il fanta (numeri 3737 / PO-3964 provvisori, li assegna il treno)

Voce nuova: «Tra gli impulsi o nel gioco in generale aggiungi pure i tifosi o le persone che fermano l'eroe dicendogli che l'hanno preso al fantacalcio, crea qualche scenetta così.» (Antonio, 29/12)

**Testi approvati il 29/12 alle 19:31. Prima di unire serve l'ok di Antonio sulle scene nuove.**

- **Cosa vede il giocatore:** 14 battute fra gli impulsi (`FANTA_3737`, src/03), ognuna su un fatto vero della carriera (gol, assist, panchina, rientro, diffida, squalifica, cambio club, digiuno...). Una riguarda la Primavera; le altre legate alla fama hanno la loro soglia. Effetti piccoli (fino a 6 punti in tutto).
- **Scena 3D, rifatta il 29/12** (Antonio, 19:31: «Va bene come scenetta ma la qualità no»): in 3D solo quattro battute (doppietta, gol, panchina, diffidato), le altre a testo. `AMB2576.fanta` (src/16, 10,4 s), quattro stacchi: tifoso di tre quarti col telefono, la rosa a tutto schermo, la reazione (pugni al cielo, mani nei capelli, mani giunte), l'eroe che risponde (pollice o mano sul cuore). Ottica stretta (settimo valore di `camera`: i gradi), espressioni con `viso3737`, luce del tardo pomeriggio, fondo fuori fuoco, due passanti. Quattro persone, 40-53 disegni per fotogramma sul banco. Filmati: sonda `video-3737.mjs`.
- **Frequenza:** ogni battuta una volta per carriera; una persona del fanta al massimo ogni 12 settimane (24 andando veloci), non ogni settimana utile. Registro della regia, chiave `fanta`. Nessun campo obbligatorio nuovo: SAVE invariato.
- **Nome:** «fantacalcio» e' riportato come marchio registrato (borsaefinanza.it); registro UIBM/EUIPO non consultato. Nel gioco si dice «il fanta»; corretta anche la vecchia riga «asta del fantacalcio aziendale». Il guardiano vieta la parola.
- **Inglese:** battute, scelte, titoli e scritte sul telefono in `tools/lingua/diz/zz-correzioni.json`.
- **Interruttore:** `window.__CPM_NO_G3737` (nessuna persona del fanta).
- **Guardiano:** `npm run fanta-3737` (verde + rosso), nella riga MAPPA di src/03. `CPM_LANG=en` lo gira in inglese, `CPM_FOTO=<cartella>` fa le foto, `CPM_K=gol|doppietta|panchina|diffidato`.
- `foto-2808.mjs`: solo il nome dei file temporanei, due corse insieme si sovrascrivevano.
- **Rosso non mio:** `rari-2594` («Un momento raro» si legge sotto il titolo della finestra) e' rosso anche sulla base senza questo giro. Verdi: fanta-3737 (due bracci, anche in inglese), regia-2593, mappa-unica; lingua-3410 braccio verde ok. Catena `ci-runner giro` non ancora girata.
