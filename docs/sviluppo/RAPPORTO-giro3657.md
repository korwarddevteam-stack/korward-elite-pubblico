# Giro 3657 · PO-3884 — Le scene cominciano a prepararsi dopo 1,2 s di Home, non 3,6

Richiesta (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

## Da dove viene
Un robot ha giocato da solo sette carriere e ha scritto ogni attesa vista. Quelle rimaste vengono quasi tutte da chi tocca
pochi secondi dopo essere arrivato nella Home, quando la scena non è ancora pronta. `dopoVelo3441` (src/16) aspettava
12 controlli da 0,3 s senza veli prima di cominciare. Il valore era del giro 3441, quando preparare voleva dire fermare la Home
a colpi di 1-2 s; oggi corpi, vestiti e programmi entrano a pezzi. I giri 3501, 3561, 3562, 3596 e 3625 l'avevano già tolto
alle loro scene.

## Che cosa cambia
`_calma3657()`: 4 controlli (1,2 s) per tutte le scene che non chiedevano altro: presidente, festa, sala stampa, riunione,
fascia, presentazione, gala, matrimonio. Dopo un velo resta 1,5 s. Rosso `window.__CPM_NO_G3657`.

## Misure (banco, processore a metà, 384x758, secondo avvio)
| da «Continua» all'inizio della preparazione | prima | dopo |
|---|---|---|
| festa del titolo | 3,7-4,1 s | 1,3-2,2 s |
| sala stampa | 4,1-4,6 s | 1,9-2,7 s |

| dal tocco alla scena, toccando a 6 s dalla Home (i due bracci insieme) | prima | dopo |
|---|---|---|
| festa del titolo | 3,44 s | 1,52 s |
| sala stampa | 1,78 s | 0,69 s |

Toccando a 9 s con il banco libero la scena è già pronta (festa 0,8-1,0 s, stampa 0,3 s; prima 1,0-1,5 e 0,3 s). Con il banco molto carico la prima
prova a 9 s dava tempi uguali nei due bracci (circa 4 s): lì il collo è il processore, non l'attesa. Il fermo più lungo della Home resta lo stesso
(454-630 ms nei due bracci). Una prova per braccio e per tempo; telefono vero non misurato.

## Controlli
Guardiano nuovo `calma-3657` (verde e rosso), nella riga src/16 della mappa.
Verdi: calma-3657, pronta-3489, 3525, 3505, 3442, 3441, 3498, 3501, 3524, 3548, 3561, 3562, 3492, apertura-stampa-3655, fila-3559, corpi-3549,
scena-davanti-3576, una-alla-volta-3598, design-system, test:logic, mappa-unica.
- pronta-3501: il braccio rosso era diventato cieco (torna al valore generale, ora 1,2 s): gli interruttori dei giri che avevano già accorciato la loro attesa
  riportano anche questa a 3,6 s (`_ROSSI3657`).
- scena-davanti-3576: la prova C montava una scena finta dopo 2 s di Home; ora le scene vere partono prima e la finta restava in fila. La prova si fa subito. Verde e rosso rifatti.
- pronta-3492 C: una volta la corsa delle settimane non si è fermata sul colloquio entro 150 s; rifatta tre volte, verde. Non so dire la causa: gli incontri di quella corsa escono a caso.
Non girati (li fa il treno): gate, partita-vera, sentinelle, career-critical.
