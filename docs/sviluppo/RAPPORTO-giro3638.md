# Giro 3638 · PO-3865 — Dopo un aggiornamento si richiedono solo i file 3D cambiati

**Richiesta (Antonio, 28/12):** «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

## Causa misurata
Dal giro 3036 un file di `assets/` già controllato da questa versione si legge dal telefono. Ma il segno «controllato» sta nella cache della
versione, che ogni aggiornamento cancella: dopo ogni rilascio (fino a tre al giorno) ogni file delle scene tornava in rete una volta anche se
identico, in fila lungo le catene di una scena, e con la rete che tace aspettava 3 s l'uno. Banco (12 file in fila, risposta a 700 ms): 8,5 s.

## Correzione
- `tools/build-dist.mjs --web` scrive `impronte.json`: ogni file di `assets/` con le prime 8 cifre dello sha256 (2442 file, 123 KB, 24 KB compressi).
- `sw.js` (`porta3638`): all'installazione confronta l'elenco della versione di prima col nuovo; un file già controllato e rimasto uguale
  resta controllato. Elenco assente, illeggibile o muto oltre 4 s: come prima, si richiede tutto.
- `deploy-pages.yml`: copia l'elenco nel sito e si ferma se manca.

## Misura (stesso banco, dopo un aggiornamento con un solo file cambiato)
| | prima | dopo |
|---|---|---|
| richieste | 12 | 1 |
| tempo | 8475 ms | 734 ms |
| due aggiornamenti di fila, niente cambiato | 12 richieste, 8472 ms | 0 richieste, 29 ms |

Telefono vero non misurato. Il guadagno parte dal **secondo** aggiornamento che contiene questo giro: al primo la versione di prima non ha un elenco.

## Guardiano
`npm run impronte-3638` (verde + rosso `CPM_ROSSO=1`, che toglie il confronto dal service worker). Nella MAPPA alla riga di `sw.js`.

## Non girati
Verdi: impronte-3638 (verde e rosso), rete-lenta-3036, sw-modelli-1417, suoni-3041, aggiornamento-3042, deploy-326, gz-1552, web-237, un-byte-3082, mappa-unica.

Gate, partita-vera, sentinelle, career-critical.
