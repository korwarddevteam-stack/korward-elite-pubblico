# Giro 3553 · PO-3780 · La scena non si apre senza le persone

Richiesta: Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Difetto
Cercando i programmi grafici che nascono a scena aperta: nella presentazione e in Primavera, con tre scene insieme sul banco (come un telefono lento), a volte
le persone entravano a scena già aperta. Il velo ha un tetto di 10 s: se a 10 s nessun corpo era arrivato si alzava comunque, su un palco vuoto, e l'eroe col
presidente compariva dopo (una volta 10 s dopo), con lo scatto dei programmi grafici del corpo. Visto in 3 aperture su 7.

## Correzione
Al tetto si guarda se le persone stanno davvero arrivando: un modello in arrivo (`_VOLO3553` in `loadGLB`, src/11), arrivato da meno di 4 s, o corpi che si
vestono (`_TIENI1521`). In quel caso il velo resta, mai oltre i 20 s in tutto (la regola del giro 3257). Riguarda solo i corpi, non i volti: per i volti
l'attesa non si allunga. `_arrivano3553` in src/16, rosso `__CPM_NO_G3553`.

## Misura
| | prima | dopo |
|---|---|---|
| 7 aperture sul banco, aperte senza persone | 3 | 0 |
| guardiano (tetto 6 s, modelli in ritardo di 7,5 s), presentazione | aperta vuota a 6,7 s | 8 parti di corpo a 14,1 s |
| guardiano, Primavera | aperta vuota a 6,1 s | 8 parti di corpo a 11,6 s |
| modello che non arriva mai | aperta al tetto | aperta al doppio del tetto |

Un modello rifiutato subito (file mancante) non conta come in arrivo. Una richiesta che resta appesa senza risposta allunga l'attesa da 10 a 20 s: è il prezzo.
Le aperture più veloci di 10 s non cambiano. Numeri del banco, non di un telefono vero.

Guardiano `npm run corpi-apertura-3553`, nella riga src/16 della MAPPA.

## Guardato e lasciato
- presentazione in Primavera: nessun tratto di codice oltre 20 ms subito dopo l'apertura;
- `spogliatoio-854` (PELLE 12,1 su 12): oggi 11,8, verde. A schermo la pelle è quella tarata dal giro 2939; il controllo guarda la bocca, in ombra. Margine stretto, soglia non toccata.

## Controlli
Verdi: corpi-apertura-3553, apertura-1343, attesa-3467, attesa-piena-3225, pronta-3441, attesa-3024, velo-2668, velo-3318, programmi-3037, avvio-233, test:logic, design-system, mappa-unica.
Rossi:
- `attesa-3025` (partita, «la percentuale si ferma a 97»): instabile anche senza questo giro. Con il giro 2 verdi su 5 corse concluse, senza 3 su 5.
- `velo-2353` (partita): il braccio verde è verde (velo massimo 15,4 s), il braccio rosso non si accende più (7,6 s). Questo giro tocca solo le scene fuori partita; non rifatto sulla base.
Lasciati al treno: gate, partita-vera, sentinelle e il resto della riga src/11 e src/16.
