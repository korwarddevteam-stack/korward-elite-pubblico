# Giro 986 (PO-1106) — alcune saghe tornano nelle carriere lunghe

Scelta di Antonio (15/12): «Ripeti solo alcune saghe». Istruttoria di partenza: `ISTRUTTORIA-PO1106.md` (giro 898).

## Quali tornano (scelta mia, motivata)
- **«La fascia» (capitano) — torna**, dopo almeno 2 stagioni dalla fine. Nella vita di un giocatore la fascia può liberarsi più volte.
- **«Il contratto» (rinnovo) — torna**, dopo almeno 2 stagioni. Si accende già solo se il contratto scade davvero: un giocatore ne ha più d'uno.
- **«Il ragazzo» (erede) — resta una volta sola**: un erede solo, e dura già due stagioni.
- **«Lo spogliatoio diviso» e le altre — invariate** (una volta). La saga del mercato (`transferSaga`) si ripeteva già e non è toccata.

## Cosa cambia (src/18-career-app.jsx, `sagaView` e `advance`)
- Le due saghe hanno `rep:2`. Una saga conclusa, o scaduta a metà, si riaccende solo se `stagione − fine ≥ 2`. Una saga ancora viva non si riaccende mai.
- Alla conclusione `advance` scrive `e` (stagione di fine) in `p.sagas[id]`. Campo lazy: nessun bump di SAVE_VERSION. I salvataggi vecchi (senza `e`) usano la stagione d'inizio `s`: una saga vissuta in passato può tornare dopo la pausa, senza migrazione.
- Frequenze dei trigger invariate (seme per stagione, 20%): cambia solo che non sono più bloccati per sempre.
- Interruttore rosso: `window.__CPM_NO_G986` (= una volta sola, come prima).

## Controlli
- `npm run saghe-986` (nuovo, riga nella MAPPA): verde 100%; rosso `CPM_NO_G986=1` esce ≠0 con 4 casi falliti (ritorno dopo pausa, rinnovo, stato vecchio, saga scaduta). Prova il blocco vero di `src/18` su stati sintetici; non gioca 10 stagioni.
- `build-src` + `check-src`: IDENTICO byte per byte. `mappa-unica`: verde.
- `test:logic`: 23 pass / 7 fail, **identico alla base senza le mie modifiche** (non mio).
- **Non girati qui** (mancano `node_modules`/playwright nel container, prove pesanti a GitHub Actions): `save-compat`, `career-critical`, `career-invariants`, catena completa. Non posso confermare che siano verdi.

## Cosa NON cambia
Frequenze, testi, effetti degli episodi, GAME_VERSION, docs/governo, le altre saghe.

## Resta aperto
- Misura vera su 10 stagioni (quante saghe in più vede il giocatore): serve una sonda su Actions.
- Pausa 2 stagioni è una mia scelta: se ti sembra poco/troppo si cambia `rep`.
- Voce nuova: nessuna.
