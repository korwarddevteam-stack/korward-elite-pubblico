# Giro 4155 · PO-4382 — il gol del compagno su punizione o rigore si conta dopo il tiro

Antonio, 2/1/2027: «Prima della punizione di un compagno già aveva assegnato il gol!».

**Causa.** Il motore decide il calcio e il gol prima che si apra la scena di sola visione (giri 249 e 926). Se tiro e gol cadono nello stesso
battito, il live apriva la scena e nello stesso istante aggiornava tabellone, riga di cronaca, momenti chiave, grafica, coro e audio.

**Misura** (gol-visione-4155, dieci partite vere con autoplay, punizioni vicine forzate in porta e in gol solo sul banco, primi 250 s):
- senza correzione (`__CPM_NO_G4155`): 22 gol in scena, 17 assegnati prima dell'esito;
- con la correzione: 22 gol in scena, 0 assegnati prima; i 16 contati dal motore a scena aperta compaiono all'esito, tabellone e riga insieme.

**Correzione** (src/15). Motore, `scoreRef`, salvataggio e sorteggi non cambiano. `score` e `matchEvents` disegnati tolgono il gol finche' l'esito
non e' scritto; cronaca, coro, grafica, audio e avviso vanno nella coda `dopoTiro4155`, che si svuota all'esito o alla chiusura della scena.
Vale anche per il rigore del compagno (stesso percorso; i gol misurati sopra sono tutti su punizione).

**Solo banco.** `__CPM_GOLPUN4155` in src/14, letto solo con `?cpmtest=1`.

**Visto e non toccato.** La visione di un calcio gia' calciato in un battito PRECEDENTE (giri 204 e 932) arriva a gol gia' in tabellone: nel gioco il
ponte del giro 191 la evita, si presenta solo provocata sul banco. Saltarla rendeva rossa piazzato-204, quindi resta com'era.
Se il motore conta il gol al minuto dopo e subito si apre un'altra scena, il tabellone cambia alla fine di quella (era cosi' anche prima).

Guardiano: `npm run gol-visione-4155` (verde e rosso), nella riga src/15 della MAPPA. Voce nuova: PO-4382.
