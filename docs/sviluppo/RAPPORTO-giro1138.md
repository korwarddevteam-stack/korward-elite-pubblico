# Giro (numero dal treno) · PO-382, PO-383, PO-425

Scelte di Antonio sul questionario del 21/12, risposta «Sì, falla»: PO-382 «Le tue leggende» (09:07), PO-383 «Bentornato» e cartolina (09:08), PO-425 apertura in due velocità (09:08). Ramo `claude/project-thread-88xl30`, un commit per idea. Uniti prima di cominciare i rami 6i86lo («Dieci anni di te», Albo dei gol) e w7xqlc; nessuna duplicazione.

## Cosa vede il giocatore
- **PO-382** Dalla Home e dall'Almanacco (Classifica, sopra l'albo d'oro) un tasto «Le tue leggende (N)»: albo delle carriere concluse con figurina, club, stagioni, gol, trofei e grado; si toccano due leggende e compare il confronto riga per riga (gol, assist, presenze, trofei, stagioni, OVR, eredità). L'iscrizione avviene all'apertura della schermata dell'addio, una volta per carriera. Vive in `localStorage` `cpm-leggende` (ultime 40), fuori dal salvataggio: nessun SAVE bump. Le carriere già concluse si iscrivono quando si riapre «Rivivi il finale». Rosso `__CPM_NO_G382`.
- **PO-383** Riaprendo dopo almeno 2 giorni: riquadro «Bentornato» con stagione e settimana, prossima partita e classifica (ultima visita in `cpm-ultima-visita`). A ogni cambio di stagione una cartolina (gol, assist, presenze, trofei, momento migliore dal diario, compagni) resta nel Profilo, in `player.cartoline383` (campo facoltativo, ultime 40). Si scrive in un solo punto (effect su `player.season`) per ogni percorso di rollover e recupera anche la stagione precedente dei salvataggi esistenti. Rosso `__CPM_NO_G383`.
- **PO-425** All'avvio stagione, prima del primo passo, scelta «Veloce / Completa» (solo se ci sono almeno 2 passi automatizzabili). Veloce: una schermata con ritiro, presidente, mercato, conferenza (tono equilibrato), maglia (si tiene) e presentazione (saltata) coi loro valori; «Avvia la stagione» li chiude. Estate, addio e sorteggi restano passi veri. Completa = il percorso di prima. Rosso `__CPM_NO_G425`.

## Limite dichiarato
La «foto dell'addio» e la «foto di squadra» sono la figurina del giocatore e lo stemma + compagni noti: nessuna immagine entra nel salvataggio (stessa scelta della cartolina del ritiro 489).
Sotto `?cpmtest=1` le tre novità sono spente salvo `__CPM_V383` / `__CPM_V425`, così i guardiani esistenti dell'apertura non cambiano.

## Misure (412 px, locale)
`npm run leggende-382`, `bentornato-383`, `apertura-425`: verde + rosso provati uno per uno, senza scroll orizzontale né errori di pagina. `save-compat` 15 pass / 0 fail, `design-system` OK, `test:logic` verde. Foto in `giri/giro1138/`.
**Non girati:** gate 14/14, catena completa, guardiani dell'apertura (home-opening, opening-gate): li lascio al treno su Actions.
