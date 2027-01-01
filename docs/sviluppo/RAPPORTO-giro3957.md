# Giro 3957 · PO-4184 — La parata ha un finale

Base: main 7.999.850 (011a14e8). GAME_VERSION non toccata.

**Richiesta.** Antonio 30/12 17:15 «Sì, ok.»; 1/1 scheda «Quali facciamo oggi?» → «Tutte e quattro». La parata girava in tondo finché non si premeva «Continua».

**Cosa cambia** (src/16)
- Dopo le quattro riprese (28,4 s di scena) il pullman frena in 5 s e si ferma, la camera passa dal primo piano dell'eroe alla via vista dall'alto, partono i coriandoli dai fianchi del pullman, la gente festeggia di più.
- A 34 s la scena sfuma nel blu (1,8 s), poi stemma del club, «Che giornata!» e una riga. Da 36,6 s non si disegna più niente (meno lavoro per il telefono).
- «Continua» c'è sempre, anche a metà e dopo la chiusura. La schermata non si chiude da sola.
- Il giro parte quando si alza il velo d'attesa e non avanza se l'app resta in secondo piano oltre 4 s.
- Vale per tutt'e due le aperture: fine stagione e W.39 prima della Nazionale (`VistaParata4088`).

**Cosa NON cambia.** Le quattro riprese, le luci, i corpi, i salvataggi, l'audio. Il componente montato senza `finale` (sonde, preparazione nascosta) gira come prima.

**Guardiano** `npm run parata-finale-3957` (riga src/16 della MAPPA), rosso `__CPM_NO_G3957`: verde = velocità finale 0, scatto massimo della camera 0,21 u per passo, chiusura a 34,0 s, 0 disegni dopo la fine, «Continua» 9 prove su 9; rosso = via ancora a 3,2 u/s, nessuna chiusura.

**Controlli (banco)**
- Verdi: parata-finale-3957, mappa-unica, test:logic, design-system, save-compat, griglia-mobile, career-critical, parata-4088, parata-pulita-2757, parata-198, parata, pronta-3441, pronta-3545, tasti-747, rifiniture-200, check-src.
- parata-legibility: rosso «non giudicata» perché guarda le riprese per 75 s e ora la scena finisce. Gira col finale spento (`__CPM_NO_G3957`), soglie identiche: verde.
- parata-838: ROSSO, e rosso allo stesso modo sulla base senza questo giro («rosso A: NON rosso»: 0,179 contro la soglia 0,16). Il braccio verde passa. Non toccato.
- Non girati: sentinelle del giro, gate completo, partita-vera (nessun file di partita toccato), telefono vero.

Foto: `giro3957-finale-parata.jpg` (Salerno, 384x758).
