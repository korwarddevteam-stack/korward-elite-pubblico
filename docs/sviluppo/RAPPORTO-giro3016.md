# Giro 3016 · PO-3243 — I volti delle scene che si aprono all'improvviso

Richiesta (Antonio 26/12): «Nelle scene 3D i volti devono essere già caricati!». Seguito dei giri 3013-3015.

## Cause
- **Murale**: la scena si apre appena si accetta l'invito della settimana; la Home preparava i tifosi solo se la scena era rimandata.
- **Riunione tecnica**: chi parla (due persone dello staff) non era fra i volti preparati.
- **Chi simula**: staff, compagni e tifosi partivano dopo nove secondi di Home, che chi simula non raggiunge; e ogni «Simula» svuotava la fila, comprese le persone della carriera. La partita importante, che di solito si gioca, non si preparava se l'ultima era stata simulata.

## Correzione (rosso `__CPM_NO_G3016`)
- `persone3013`: i 5 tifosi del murale appena l'invito è possibile (popolarità 50, mai visto); i due relatori della riunione della prossima partita importante, presi dai dati della riunione stessa.
- `fermaTeste2356`: «Simula» annulla i volti della partita, non quelli delle persone della carriera.
- `src/18`: dopo una partita simulata il secondo gruppo parte a 3,5 s invece di 9; le partite con riunione tecnica preparano le loro teste anche a chi simula.

## Misure (banco, corpi accesi, scene aperte dopo la preparazione)
| scena | volti in quadro | non pronti a velo alzato |
|---|---|---|
| murale | 6 | 0 (prima del 3013: 4) |
| contestazione | 6 | 0 (prima del 3013: 5) |
| matrimonio | 4 | 0 |
| lite, casa al mare, nascita | 1 | 0 |

## Limiti dichiarati
- La lista della riunione è controllata, la scena della riunione non è stata riaperta nel censimento.
- Carriera nuova: letto nel codice, la preparazione parte già all'arrivo nel club; non misurata.
- Disegno molto lento: resta il tetto di 10 s del velo.
- Non girati: gate completo, partita-vera, sentinelle.

## Guardiano
`npm run volti-casa-3013`, sezione G nuova (liste e fila, verde e rosso).
