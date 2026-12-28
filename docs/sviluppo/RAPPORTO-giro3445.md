# Giri 3445-3449 · PO-3672-3676 · Il gioco risponde prima fuori dalle scene 3D

Richiesta di Antonio, 28/12: «cerca di ottimizzare le prestazioni il più possibile! spingi spingi spingi!».
Ambito: avvio, tocco e cambio schermata, «Vai al prossimo momento», carriere lunghe. Fuori ambito: apertura delle scene 3D (altri giri).
Base delle misure: sito costruito, processore rallentato 4 volte, 384x758, salvataggio della dodicesima stagione. Nessun telefono vero.

| Giro | Cosa rallentava | Prima | Dopo | Ritirata |
|---|---|---|---|---|
| 3445 | nei menu la preparazione dei volti si metteva davanti al dito | dopo un tocco 16-18 pezzi di lavoro nei primi 150 ms | 0 | `__CPM_NO_G3445` |
| 3446 | la testa comune dei volti si preparava in un colpo, 3-4 s dopo «Continua» | fermo di 807 ms, altri 431-478 a ogni livello di dettaglio | tratti di ~10 ms; resta un pezzo di ~90-120 | `__CPM_NO_G3446` |
| 3447 | i ritocchi del corpo con la maglia | 371 + 253 ms | sotto 130 (banco, CPU x2: 518 → 128) | `__CPM_NO_G3447` |
| 3448 | il codice della carriera si traduceva dentro il tocco su «Continua» | prima schermata 1008-1112 ms, compito 724-832 | 820-864 ms, compito 566-653 (3 coppie alternate) | `CPM_NO_G3448=1` alla costruzione |
| 3449 | in «Vai al prossimo momento» ogni ridisegno faceva ripartire l'attesa di 220 ms | 1593 ms a settimana (CPU x2) | 1241-1296 ms | `__CPM_NO_G3449` |

## Cosa non cambia
- Volti e corpi sono identici bit per bit (34 impronte della testa, 21 maglie del corpo). Le funzioni che entrano nella firma dei volti sul disco non sono toccate: nessuno deve ricuocere i volti.
- 3445 non vale sotto il velo di una scena: lì chi gioca aspetta proprio i volti.
- 3449: fra un ridisegno e il passo dopo restano sempre almeno 60 ms, perché «Ferma» risponda.

## Trovato strada facendo
Con ridisegni ogni 100 ms la corsa di prima non faceva **nemmeno un passo** in 12 s (braccio rosso di `salto-passo-3449`). È una via concreta per cui il salto poteva sembrare bloccato su un telefono; non è stata osservata su un telefono vero.

## Provato e scartato
Dare la precedenza alla partita simulata rispetto ai volti durante il salto: nessun guadagno misurabile, tolto.

## Controlli
- `testa-tratti-3446` (3445 e 3446), `salto-passo-3449`: verde più rosso. Righe della MAPPA: src/16 e src/18.
- `corpo-1942` ha un terzo braccio per il 3447; `carriera-dopo-3171` ha il punto C e il rosso `CPM_ROSSO3448=1` per il 3448.

## Resta aperto
- Con molti volti da preparare la Home tiene il processore occupato dopo «Continua»: da rimisurare con i volti già pronti (giri 3396/3397).
- Sfocatura dell'immagine dell'avatar: 256-304 ms in un colpo poco dopo l'apertura della Home (src/17, `liscia`).
