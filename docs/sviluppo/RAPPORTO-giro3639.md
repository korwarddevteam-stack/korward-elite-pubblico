# Giro 3639 · PO-3866 — Maniche e teste calcolate una volta sola restano sul telefono

**Richiesta (Antonio, 28/12):** «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

## Causa misurata
Gioco riaperto, dalla Home a una scena, processore rallentato 4 volte. A ogni avvio si rifanno da zero due forme che dipendono solo dai file dei
modelli: la manica lunga di giacche e tute (`_maniche2014`, 0,35-0,42 s per corpo) e la testa arrotondata (`_tondo3446g`, 0,35-0,38 s).

## Correzione
`src/12` (`_M3639`), usata da `_maniche2014` e da `_tondo3446g` (`src/16`): la geometria finita si conserva in numeri, senza perdita, nel telefono
(`cpm-forme3639`, al massimo 24 forme e 6 MB) e alla riapertura si legge. La chiave contiene l'impronta di tutto ciò che entra nel conto, la firma
del codice che lo fa e gli interruttori accesi: una forma nuova non trova mai una copia vecchia, un aggiornamento che non tocca quel codice non
la butta. La copia letta si lascia andare appena usata.

## Misura (stesso profilo, tempo del processore a 4x)
| | prima | dopo |
|---|---|---|
| maniche (scena del preparatore) | 423 ms | 11 ms |
| maniche (contestazione) | 491 ms | 46 ms |
| teste arrotondate (contestazione) | 358 ms | 85 ms |

Forme riprese contro forme calcolate: 3 su 3 uguali numero per numero. Spazio: 3 forme 854 KB. Il tempo totale di apertura sul banco varia troppo fra
un giro e l'altro (scheda grafica simulata) per attribuirgli un guadagno. Telefono vero non misurato.

## Regola per chi viene dopo
Chi fa usare una funzione nuova a `_maniche2014` o `_tondo3446g` la aggiunge alla firma (`_chiaveManiche3639`, `_chiaveTesta3639`): il guardiano lo controlla.

## Guardiano
`npm run forme-3639` (verde + rosso `CPM_ROSSO=1` = `__CPM_NO_G3639`), nella MAPPA alla riga di `src/12-13`.

## Trovato e riparato: la pagina di prova delle teste
Dal giro 3450 (28/12) `teste-470.html` non caricava più le teste (`_carica1552` sta in `src/11`, che quella pagina non ha): i controlli che la usano
restavano appesi. Ora carica il file intero. Il gioco non era toccato.

## Controlli rifatti sopra la 803
I 43 controlli che usano la pagina delle teste: 42 verdi. Rosso `estratti-809`: l'elenco nomina file di altri giri (asta-bandierina-3286,
porta-palla-3556, stadio-3588, sonda-214, gesture-window, catene-possesso, passo-1071) e prove locali non versionate; nessun file di questi due giri.
`corpi-3575` rosso con tre controlli insieme (vestizione del preparatore, quota 0,63 su 0,5), verde da solo (0,28).
Non girati: gate completo, partita-vera, sentinelle, career-critical. Telefono vero non misurato.
