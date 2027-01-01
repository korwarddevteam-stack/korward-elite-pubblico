# Giro 3411 · PO-3638 — L'inglese si accende

**Richiesta (Antonio, 1/1/2027 21:17):** «Accendi inglese».

**Cosa vede chi gioca**
- Telefono in italiano: tutto come prima, nessun file in più.
- Telefono in un'altra lingua, primo avvio: gioco in inglese, anche dal secondo avvio in poi.
- Chi ha già una carriera resta in italiano, qualunque lingua abbia il telefono.
- Tutti trovano «Italiano / English» in Opzioni; la scelta vince sul telefono. I salvataggi sono gli stessi nelle due lingue.

**Cosa è cambiato**
- `src/00-head.html`: `APERTA=true`; la lingua presa dal telefono si salva subito in `cpm-lingua` (senza, al secondo avvio la carriera appena creata faceva tornare l'italiano).
- `src/06`: in inglese non si applicano gli accordi al femminile di «procuratrice» (il dizionario conosce la forma di partenza).
- `tools/lingua/diz/zz-accensione-3411.json`: circa 700 frasi nuove (scritte arrivate fra la 788 e la 857: guida di Corrado e Nadia, commenti della settimana, rientro dal prestito, provini, spogliatoio, musiche, parata).

**Guardiani:** `npm run lingua-avvio-3411` nuovo (sei telefoni finti, verde + rosso, ~1 min per braccio), nella riga della MAPPA di `src/00-head.html` accanto a `lingua-3410`.

**Misure:** giocatore-robot in inglese su 6 salvataggi e una carriera nuova: 7.245 scritte raccolte, 0 errori di pagina. Le frasi italiane trovate sono state tradotte; restano nomi di persone, club, stadi, emittenti e i cori.

**Non provato:** telefono vero; gate completo; `privacy.html` esterna resta in italiano.

**Per tornare indietro:** `APERTA=false` in `src/00-head.html`, poi `node tools/build-src.mjs`. Chi ha già scelto English lo tiene.
