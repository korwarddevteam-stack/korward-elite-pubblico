# Giro 3668 · PO-3895 — La conferenza quasi pronta non si butta

Richiesta (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

## Difetto
Robot `censo-3559` su `save-1537-offerta` (cambio di club, processore a metà, due robot insieme): durante «Vai al prossimo momento» l'ufficio e poi la scelta si sono presi il posto mentre la sala stampa si montava (5,8 e 5,2 s già spesi).
L'intervista si è aperta fredda: 5,4 s.

## Che cosa cambia
`_quasi3668` (src/16): se la sala stampa ha già i corpi, o si monta da 3 s, finisce; ufficio e scelta aspettano in fila e partono subito dopo. Mai oltre 12 s dall'inizio. Se la sala è appena partita, passano davanti come prima.
Rosso `window.__CPM_NO_G3668`.

## Misura
Stessa carriera rigiocata dal robot, i due bracci insieme: con la correzione la sala si monta una volta e l'intervista si apre pronta in 0,28 s; col rosso la sala viene buttata tre volte. Il robot ha un po' di caso: è una partita per braccio.

## Controllo
`pronta-3668`, verde e rosso: conta i montaggi e l'ordine, non i secondi. Telefono vero non misurato.
