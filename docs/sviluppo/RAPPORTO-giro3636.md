# Giro 3636 · PO-3863 — Vestiti, calzettoni e gesti restano pronti dopo un aggiornamento

**Richiesta** (PO, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Causa misurata
Tre magazzini del telefono, colori di giacche e pantaloni (3478), calzettoni (3319) e gesti costruiti (3320), avevano la versione del gioco nella chiave. A ogni versione si svuotavano e la prima partita rifaceva tutto. Il codice che li disegna, nelle ultime 40 versioni (760-801), e' cambiato 2, 1 e 1 volta.

Secondo difetto, trovato provando: 2 trame su 6 a volte non si ritrovavano fra un'apertura e l'altra (trame-3478 rosso). Il pantalone nasceva dalla tela del calzettone; alla riapertura quella tela arriva dal disco un attimo dopo, quindi l'immagine di partenza, e la chiave, potevano essere altre.

## Correzione
- `_firma3636(quale)`: la chiave porta l'impronta del codice che produce quel disegno, come gli abiti nel 3436. Se un pezzo non si trova, si torna alla versione del gioco.
- La chiave dei calzettoni legge anche l'impronta a 128 punti dell'immagine di partenza (prima 8x8).
- `_SOTTO3636`: i pantaloni partono sempre dalla gamba nuda. Maschera identica; cambia solo la scarpa di chi sta in panchina, al massimo 16 livelli su 255 sull'1,7% dei valori della trama, come gia' nelle altre scene dal 3577.

## Misura (percorso vero fino all'ingresso in campo, CPU del banco)
| | prima versione | dopo un aggiornamento, prima del giro | dopo il giro |
|---|---|---|---|
| giacche e pantaloni | 6 fatte | 6 rifatte | 0 rifatte, 6 riprese identiche |
| calzettoni | 12 fatti | 12 rifatti | 0 rifatti, 12 ripresi identici |
| gesti | 128-129 fatti | tutti rifatti | 2 rifatti, 126 ripresi identici |

Lavoro risparmiato alla prima partita dopo l'aggiornamento: circa 1 s sul banco senza rallentare la CPU (226 + 299 + 434 ms), di piu' su un telefono lento. Telefono vero non misurato.
La prima versione che porta questo giro svuota i magazzini un'ultima volta (la chiave cambia forma).

## Guardiano
`npm run aggiornamento-3636`: S (statico) l'impronta copre tutte le funzioni usate; A dopo un'altra versione si riprende tutto; B identico bit per bit; C col pittore cambiato non si riprende niente. Rosso `__CPM_NO_G3636`.
REGOLA: chi aggiunge a uno dei tre pittori una funzione di fuori la aggiunge in `_firma3636`.

## Controlli
Verdi: aggiornamento-3636 (verde e rosso), trame-3478 (prima rosso), calze-3319, gesti-3320, calze-svelte-3452, sotto-tuta-3577, trama-colori-3635, abiti-3435, calze-2112, polsini-1105, riunione-2789, design-system, test:logic, mappa-unica.

## Non girati
gate, partita-vera, sentinelle, career-critical: al treno.
