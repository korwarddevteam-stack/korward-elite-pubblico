# Giro 3506 · PO-3733 — l'intervista dopo la partita si apre subito

Richiesta (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento».

## Cosa cambia
- A partita finita, mentre si legge il riepilogo, la sala stampa si monta di nascosto (stessa chiave `stampa` del giro 3505).
- Solo se l'intervista ci sarà davvero: `preparaDopo3506` usa la stessa regola (`intervista183`), lo stesso risultato (`_buildEndResult`),
  la stessa squadra e la stessa sala di casa che userà la finestra.
- Una sala preparata e non usata si butta dopo tre controlli nella Home (~18 s), per non occupare il posto delle altre scene.
- Rosso unico `__CPM_NO_G3506`. Nessuna scena nuova, nessun campo di salvataggio.

## Misure (banco, processore ×2, scheda grafica simulata; telefono vero non misurato)
| | rosso | verde |
|---|---|---|
| dalla domanda alla sala visibile | 3,9 s | 0,34 s |
| pronta dopo il fischio | — | 8,3 s |

Chi chiude il riepilogo prima aspetta solo il resto della preparazione.

## Controlli
- `pronta-3506` verde e `:rosso` (cade solo A).
- `memoria-3463` verde: due partite vere, 158 e 172 MB nella Home (tetto 260), nessuna scena finita ancora viva.
- `interviste-183`, `sequenza-483`, `pronta-3505`, `mappa-unica` verdi; check-src eseguito.

## Non fatto
Zona mista della settimana: si apre come prima. Gate completo, partita-vera, memoria-2483 e mappa intera li fa il treno.
