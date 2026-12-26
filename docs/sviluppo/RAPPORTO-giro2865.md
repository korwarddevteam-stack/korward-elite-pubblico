# Giro 2865 · PO-3092 — Il compagno servito vicino alla porta non tira addosso al portiere

Richiesta di Antonio (25/12): «Molto spesso i tiri sono ravvicinati al portiere […] ti invito a rivedere un po' le distanze e rendere più naturali le conclusioni».

**Misurato** (seme 853 h3, tacco per Spencer): l'eroe serve da 16 m dalla linea di porta, il compagno veniva lanciato altri 8 m avanti e calciava a 8,5 m, col portiere a 4,4 m e un altro compagno
fra lui e la porta.

**Correzione** (src/12, rosso `__CPM_NO_G2865`). Chi riceve sta al massimo 2,5 u più avanti di chi passa quando si è già vicini alla porta; se il passaggio diventa troppo corto il punto si allarga
di lato. Dal passaggio al pallone in porta gli altri compagni si tolgono dalla linea fra chi riceve e la porta. Esito, probabilità e durata non cambiano.

**Salto corretto** (difetto del giro 2849, trovato dal gate completo, scena gi66). Nella lettura, se l'eroe si spostava, un compagno finito lontano dall'altra parte della linea veniva riportato al
lato di prima con un salto di 24 u: 3 volte su 8. Ora il lato si aggiorna e a scena aperta lo scostamento va a velocità di corsa: 0 volte su 16.

**Misura.** Punto di ricezione 8,1 → 13,6 u dalla linea; tiro da 14 m; compagno più vicino al pallone in volo 3,6 u.

**Guardiano.** `npm run ricevente-lontano-2865` (testimoni `__CPM_G2865`, `__CPM_V2865`). Il salto lo vede il controllo `motion` del gate.

**Fuori ambito.** I cross sul secondo palo, dove il colpo di testa da 8-9 m è naturale.

**Nota di versione.** Il compagno che servi vicino alla porta riceve di fianco e tira da più lontano, con la linea libera: niente più conclusioni addosso al portiere.
