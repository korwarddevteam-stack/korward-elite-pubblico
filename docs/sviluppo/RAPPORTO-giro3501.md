# Giro 3501 · PO-3728 — «Avvia Stagione» toccato dopo pochi secondi di Home

Antonio 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento».

## Causa misurata
La piazza col pullman si prepara dietro la Home (giro 3499), ma la preparazione partiva 3,7 s dopo «Continua»: `dopoVelo3441` vuole 12 controlli di fila senza veli (3,6 s) anche quando nessun velo è mai comparso. Chi toccava dopo 6 s trovava ancora una trentina di programmi grafici da fare, tutti insieme.

## Che cosa cambia
- `dopoVelo3441(f, quiete)`: secondo argomento facoltativo (src/16). La preparazione di partenza e ritiro lo usa con 4 (1,2 s, src/18). Tutte le altre scene restano a 12; dopo un velo restano 5.
- Rosso `__CPM_NO_G3501`.

## Misure (banco, processore x2, 384x758, secondo avvio; telefono vero non misurato)
| Dal tocco al pullman visibile | prima | dopo |
|---|---|---|
| 6 s di Home (5 coppie) | 3,1-3,5 s | 1,2-1,9 s |
| 3 s di Home (2 coppie) | 2,8-3,1 s | 2,7-3,0 s (uguale) |

La preparazione finisce a 9,5 s da «Continua» invece di 12,2. I fermi della Home hanno la stessa misura (il più lungo 250-300 ms), solo prima nel tempo.

## Resta
Toccando entro circa 3 s il tempo è quello di prima: 1,8 s su 3,1 sono lavoro della scheda grafica simulata del banco, 0,7 s attesa dei programmi. A pezzi, con attesa dei programmi o con programmi scaldati prima era già stato provato e scartato (giro 3499).

## Controlli
`npm run pronta-3501` (verde e rosso, 3 volte su 3), righe src/16 e src/18 della MAPPA; mappa-unica verde. Giro di controllo: vedi messaggio al treno.
