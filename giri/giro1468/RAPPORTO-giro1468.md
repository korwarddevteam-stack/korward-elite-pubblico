# Giro 1468 · PO-1695 — sala stampa 3D al rientro: provato, guadagno piccolo, non tenuto (solo rapporto)

Seguito del giro 1465: aprendo la Home dopo la partita, la sala stampa dell'intervista (`SalaStampa1187`, src/16) fa un compito di
1,9-2,1 s col Chrome 161: il primo fotogramma (10 programmi compilati, 1,0-1,2 s) e, nello stesso compito, la preparazione del corpo
dell'eroe (la promessa del pacchetto e' gia' risolta, quindi gira subito dopo come microtask).

## Prova

Corpo preparato nel compito DOPO quello del primo fotogramma (`setTimeout 0` fra i due, interruttore `__CPM_NO_G1468`). Sonda del
rientro (`/tmp/sonde/rientro-1465.mjs`), S12, Chrome 161, compiti lunghi dal fischio alla Home:

| | compiti lunghi alla Home | il piu' lungo | totale |
|---|---|---|---|
| senza | 1936 · 796 · 633 ms | 1,9 s | 3,4 s |
| con | 1434 · 1285 · 806 · 389 ms | 1,4 s | 3,9 s |

Il compito piu' lungo scende di mezzo secondo, ma il totale fermo cresce di mezzo secondo: separato dal disegno, il corpo aspetta la
scheda grafica (la prima lettura di pixel paga il lavoro del primo fotogramma, come al giro 1467). Come chiesto, mi fermo qui: niente
codice. Il costo vero sul telefono lo dira' la riga «compilazione grafica» del 📊 (giro 1466).
