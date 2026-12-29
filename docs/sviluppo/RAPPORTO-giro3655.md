# Giro 3655 · PO-3882 — La conferenza di inizio stagione si apre già pronta

**Richiesta (Antonio, 28/12):** «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

## Come è stata trovata
Un robot ha giocato tre carriere (`carriera-2483`, `save-1531-inizio-stagione`, `save-1533-fine-st3`, 7 minuti l'una) segnando ogni schermata d'attesa davanti al
giocatore e quanto dura. La più lunga era «La conferenza stampa» dei passi di inizio stagione: 3,4 e 3,5 s, in tutte e due le carriere che ci passano.
Seguono: scelte 2,2 s, arrivo in ritiro 1,7-2,1 s, zona mista 1,8 s, presentazione dopo un trasferimento 1,7 s (il robot tocca subito, senza leggere).

## Causa misurata
La sala (`SalaStampa1187` nel `Quadro2797`, giro 3341) si montava solo quando arrivava il suo passo. Le altre interviste si preparano prima dal giro 3505, questa no.

## Correzione
`src/17` e `src/18`: la sala si monta di nascosto durante i passi che la precedono (presidente, mercato), con la chiave 'stampa' e la fila del giro 3559; la serata di
presentazione (3442) si mette in fila dietro. Chi prepara e chi apre passano dagli stessi dati (`dati3655`, `firma3655`). Finché c'è da fare questa conferenza la sala
non viene data all'intervista della partita. Se la stagione si avvia con «Veloce» o il foglio si chiude, la sala si smonta.

## Misura (percorso vero, processore rallentato 2 volte, 6 s di lettura per passo)
| | prima | dopo |
|---|---|---|
| dal passo della conferenza alla sala visibile | 4,46 s | 0,27 s |

Stessa scena e stessa inquadratura nelle due foto. Telefono vero non misurato.

## Guardiano
`npm run apertura-stampa-3655` (verde + rosso `CPM_ROSSO=1` = `__CPM_NO_G3655`), nella MAPPA alla riga di `src/18`.

## Provato e scartato in questo giro (niente nel gioco)
- Stesso numero di luci in tutte le scene fuori partita, per riusare i programmi grafici: 53 programmi invece di 76 su quattro scene, ma tempo peggiore (19-23 s contro
  15-17) o uguale nella versione leggera (16,1 contro 15,8).
- Unire i pezzi fermi e tingere gli abiti da donna con conti più svelti: risultato identico, ma 80 ms in tutto su tre scene.

## Controllo riparato
`apertura-3d-3341` era rosso anche senza questo giro («la piazza del pullman resta in memoria»): dal giro 3498 mentre c'è il pullman si monta già il campo del ritiro, e il
controllo lo contava come avanzo. Ora conta solo le scene vive che non si disegnano più da 5 s (2 viste, 1 viva perché a schermo, 0 ferme). Verde e rosso rifatti.

## Controlli rifatti
Verdi: apertura-stampa-3655, apertura-3d-3341, pronta-3441, 3442, 3499, 3505, 3561, 3595, posto-scelto-3578, fila-3559, scena-davanti-3576, una-alla-volta-3598,
yield-sicuri-3609, design-system, test:logic, mappa-unica. Rosso `pronta-3498` A (campo del ritiro, 4,9 s su 1,5), rosso già noto dell'area del ritiro: in quel percorso la
sala di questo giro non si prepara. Non girati: gate completo, partita-vera, sentinelle, career-critical.
