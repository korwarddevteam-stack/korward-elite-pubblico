# Giro 3523 · PO-3750 — l'intervista dopo la partita è pronta quando arriva

Richiesta (Antonio 28/12 10:57): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

## Causa
La sala stampa (`SalaStampa1187`) cominciava a montarsi quando l'intervista era già davanti. È la scena 3D che si vede più spesso fuori dal campo.

## Che cosa cambia
Al fischio finale `LiveMatch` passa il risultato alla carriera (`onFine3523`). La carriera sa già se ci sarà l'intervista (`intervista183` è seminata: stessa partita, stessa risposta) e, se c'è, monta la sala di nascosto dopo 1,2 s (macchina del giro 3441, chiave `sala`). Quando arriva l'intervista la sala è già lì; punteggio, sigle e titoli sono scritte sopra la scena e arrivano dopo.

La firma è ciò che la stanza disegna: chi ospita, competizione, nome, volto, due testate, trofei. Se qualcosa cambia la sala si rimonta come prima. Senza intervista entro 6 s dall'uscita dalla partita la stanza si smonta. La regia della sala parte da zero quando la si vede.

Rosso: `window.__CPM_NO_G3523`.

## Misure (banco, processore ×2, dall'intervista che compare alla sala senza velo)
| Caso | Prima | Dopo |
|---|---|---|
| fischio finale letto con calma (12 s) | 4,9 s | 0,4 s |
| fischio finale chiuso in fretta (3 s + quattro tocchi) | 4,9 s | 0,2 s |

Mentre si prepara il fischio finale si ferma al massimo 0,6 s. Con la quiete intera di 3,6 s (la regola delle altre scene) chi leggeva in fretta aspettava ancora 2,8 s: per questo 1,2 s. Telefono vero non misurato.

## Che cosa resta come prima
- Intervista della settimana (zona mista) e conferenza prima della partita: prossimo giro.
- Telefoni sotto 4 GB: nessuna preparazione.

## Controllo
`npm run pronta-3523` (I intervista, N partita senza intervista = nessuna stanza), `CPM_ROSSO=1` deve bocciare solo «I tempo», `CPM_LEGGE` = millisecondi di lettura. In `ci-runner.mjs`, riga di `src/16`. Solo banco: `window.__CPM_CONTINUA215()` chiude la partita col motore, come «Simula» dell'avviso.

## Controlli vicini
Verdi: sala-1187, sala-1360, conferenza-1577, prematch-3235, intervista-pc-416, sequenza-483, memoria-3463 (165 MB dopo due partite, nessuna scena viva; la prima volta il robot si era fermato nella Home dopo una partita, rifatto da solo: verde).
- sala-1751 punto B (dettaglio in basso, 13,3 contro 12,5) rosso anche con questo giro spento (13,2 contro 12,8): non dipende da qui, ed è già fra i rossi noti del treno grande.
- intervista-231 dura più dei 700 s della coda: non giudicato qui, resta al treno.
- Non girati: gate, partita-vera, catena.
- pronta-3523 rosso caduto una volta su tre: davanti all'intervista era uscito un «momento» di carriera, che è a caso. Ora il controllo gli risponde; quel caso non si è più ripresentato, quindi la risposta non è stata vista all'opera.
