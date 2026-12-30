# Giro 3912 · PO-4139 · La maglia lanciata alla curva

Antonio 30/12: «Il lancio della maglia alla curva: la maglia non è corretta. Sistema la scena».

- **Causa:** la maglia in mano all'eroe era un ritaglio di stoffa a due colori (tela 64 px a T, maniche squadrate): niente cognome, numero, stemma, sponsor.
- **Ora:** e' la maglia che l'eroe aveva addosso (stessa forma e stesso materiale del corpo, `_maglia3912`, src/12), mossa da 87 nodi di stoffa. Quindi casa, trasferta e Nazionale seguono da sole. L'eroe la mostra col nome verso i tifosi, la lancia raccolta, il tifoso la tiene distesa col nome verso il campo; la camera si avvicina un po' di piu'.
- **Stoffa:** lato piu' lungo al massimo 1,11 volte (prima stesura 1,51); a 10 fotogrammi al secondo si annodava in volo: in mano al tifoso si distende in 0,4 s.
- **Guardiano:** `npm run maglia-3912` (verde + rosso `__CPM_NO_G3912`). Prima di forzare la scena aspetta `playing`: col fischio d'inizio in arrivo la scena si chiudeva a meta'.
- **Verdi sul codice finale:** maglia-3912, curva-varianti-2584, sotto-curva-2583, scambio-1031, mappa-unica, test:logic, check-src. Verdi prima dell'ultimo ritocco alla sola stoffa: curva-gambe-2614, curva-gambe-2770, curva-pose-2672.
- **Rosso:** budget-1631 (21 sfori sui tempi degli highlight, banco carico con altri browser accesi; scene non toccate da questo giro). Non confrontato con main.
- **Non girati:** gate completo, partita-vera, catena intera. Maglia da trasferta e Nazionale non fotografate.
- **Voce nuova:** lo scambio di maglia a fine partita usa ancora la stoffa semplificata.

## Seguito: lo scambio di maglia a fine partita (30/12)

Lancio approvato da Antonio il 30/12 («Ok al nuovo lancio della maglietta»). Lo scambio aveva lo stesso difetto: due ritagli a due colori, senza cognome, numero e sponsor.

- Le due maglie dello scambio sono quelle vere dei due giocatori (`_scambio3912`, src/12): stessa forma, stesso materiale, ognuna col suo nome.
- Appena tolta la maglia e' raccolta fra le mani e si apre mentre scendono; si porge con una mano per il colletto, col dorso verso la camera; prima di infilarla si raccoglie. In quei due tratti e' guidata, nel passaggio e' stoffa.
- La camera sta di fianco ai due (prima di tre quarti, dietro l'avversario: una maglia copriva l'altra). Avambraccio dietro la maglia, dita sul colletto.
- La stretta con la mano sulla spalla (giro 3691) non e' cambiata.
- Nel lancio la maglia non va piu' a un tifoso dietro un tamburino (la copriva: visto con la Nazionale). Il resto del lancio e' come approvato.
- Fotografate in partite vere la trasferta e la Nazionale, nel lancio e nello scambio (`tests/visual/vere-3912.mjs`).

Rosso `__CPM_NO_G3912` anche per lo scambio. Guardiani: `scambio-1031` pretende due maglie vere in ogni fotogramma e misura «pende» solo a maglia aperta (raccolta di proposito nei due tratti detti sopra). `maglia-868` era rosso perche' cercava ancora l'abbraccio di prima del giro 3691: ora riconosce la stretta approvata.

Verdi: scambio-1031, scambio-1025, maglia-868, abbraccio-3323, maglia-3912, curva-varianti-2584, sotto-curva-2583, mappa-unica, test:logic, asset-pubblici. Non girati: gate completo, partita-vera, catena completa, budget-1631 (rosso nel giro precedente su macchina carica, mai confrontato con main).

Osservato una volta sola e non riprodotto: in una foto di prova, a scena congelata, il corpo dell'avversario non era disegnato (3,8 s). Nelle prove successive e nei filmati non e' piu' successo; causa non trovata.
