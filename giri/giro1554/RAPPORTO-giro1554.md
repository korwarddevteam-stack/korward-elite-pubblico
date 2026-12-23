# Giro 1554 · PO-1781 · Carriera lunga: salvataggio, apertura, «Avanza settimana»

Richiesta (coordinatore, 23/12 18:54): carriera di 10 stagioni o più, peso del salvataggio, tempo di apertura e di «Avanza settimana».

**Esito: nessun difetto, nessuna correzione.** Dopo 12 stagioni il gioco si apre e avanza come alla prima.

## Come
Sonda scratch (non committata): 12 stagioni simulate sugli handler veri (`__CPM_CAREER.step()`, come `career-sim-test`),
salvataggio misurato a ogni cambio di stagione; poi lo stesso salvataggio riaperto su pagina nuova a 412x915, **CPU x4**,
corpi spenti, contro un salvataggio di prima stagione. Banco Chromium, non confermato sul telefono.
Le due misure di apertura sono state prese mentre girava anche la sonda del giro 1553 (stessa macchina): il confronto fra i
due salvataggi regge, i valori assoluti sono un po' gonfiati.

## Peso del salvataggio (chiave `cpm-v3`)
| stagioni | KB | localStorage totale |
|---|---|---|
| 1 | 36 | 51 |
| 5 | 79 | 149 |
| 10 | 113 | 221 |
| 12 | 126 | 248 |

Crescita lineare, ~8 KB a stagione. Le voci che crescono: `diary` (31 KB a 12 stagioni), `albo340` (20 KB), poi `matchHistory`,
`calendar`, `giocatoreMese1015`, `impMem` (5-8 KB, stabili). Lettura del JSON 1-5 ms. A questo passo 30 stagioni stanno sotto i 400 KB:
lontano dal limite del localStorage (circa 5 MB), non serve potare niente.

## Tempi, CPU x4
| | 1ª stagione (36 KB) | 13ª stagione (126 KB) |
|---|---|---|
| pagina → Home con «Continua» | 3,3-3,4 s | 3,3-4,0 s |
| «Continua» → carriera pronta | 1,28-1,35 s | 1,26-1,47 s |
| compito più lungo all'apertura | 0,68-0,78 s | 0,74-0,90 s |
| settimana simulata, compito più lungo | 0,59-0,92 s | 0,39-0,62 s |
| fine stagione (passaggio), compito più lungo | 0,95 s (2,4 s in tutto) | 1,02 s (2,4 s in tutto) |

Le settimane simulate costano come prima (sono la partita simulata del motore, giri 1332/1520).

## Guardiano
Nessuno: non c'è un difetto da tenere fermo. Se servisse in futuro, la misura del peso si può aggiungere a `career-sim-test`.
