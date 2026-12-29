# Giro 3656 · PO-3883 — Il campo del ritiro continua a montarsi durante il pullman

Richiesta (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

## Difetto
Dietro la Home di inizio stagione si preparano prima la piazza del pullman (`partenza`), poi il campo del ritiro (`ritiro`).
Toccando «Avvia Stagione» col campo a metà, la regola del giro 3559 (chi si apre fa cedere le scene che si stanno montando)
rimetteva il campo in fila. La fila sta ferma finché c'è una scena davanti: per tutto il viaggio non si montava niente e
la pagina del ritiro si apriva senza campo. Era il rosso fisso di `pronta-3498` A, presente anche sulla 803.

Traccia (banco, processore a metà): campo cominciato a 12,7 s, tocco a 20,3 s, campo rimesso in fila, pagina a 38,2 s, campo visibile a 42,6 s.

## Correzione (src/16)
`_SEGUITO3656` dice che il campo è il seguito della piazza:
- se la piazza era già pronta, all'apertura il campo continua a montarsi;
- se la piazza non era pronta, il campo cede come prima e riparte sotto la piazza quando questa si vede.
Le altre scene restano come nel 3559. Rosso `window.__CPM_NO_G3656`.

## Misure (banco, `pronta-3498`, processore a metà, stesso flusso)
| | prima (rosso) | dopo |
|---|---|---|
| pagina del ritiro senza campo | 4,91 s | 0,30-0,44 s |
| fermo più lungo durante il pullman | 221 ms | 297 ms |
| lavoro in tutto durante il pullman | 17,6 s | 18,4 s |

Una prova per braccio sul fermo durante il pullman: la differenza sta nel rumore del banco. Telefono vero non misurato.
Con attese diverse in Home (`CPM_WH=2500`) i due bracci sono uguali (0,28 e 0,37 s): il difetto dipende dal momento del tocco.

## Controlli
`pronta-3498` ha un braccio rosso in più (`CPM_ROSSO=3656`). Girati su questo ramo:

- verdi: pronta-3498 (verde e due rossi), pronta-3499, apertura-stampa-3655, apertura-3d-3341, fila-3559, posto-scelto-3578, pronta-3562, pronta-3442, una-alla-volta-3598, yield-sicuri-3609, design-system, test:logic, mappa-unica;
- pronta-3501: rosso su B in coda (3,58 s, tetto 3) con altri browser accesi; rifatto da solo 2,04 s, con questo giro spento 2,06 s. Verde.

Non girati (li fa il treno): gate, partita-vera, sentinelle, career-critical.
