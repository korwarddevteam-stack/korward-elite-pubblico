# Giri 1861-1862 · PO-2088/2089 · La punizione per un compagno

Richiesta di Antonio (23/12, 23:31): «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri».

## Nota di versione
Le punizioni crossate in area non finiscono più «sul palo» o in una parata a vuoto: se falliscono le respinge un difensore, vanno in angolo o escono dal fondo. Sulle punizioni centrali i difensori proteggono l'area ai lati della barriera.

## Difetto misurato
Banco, corpi accesi, telefono 384×758, un campione ogni 16 ms.
- gi51 «In area per l'incornata del compagno», esito palo: il pallone vola verso il compagno (z 7,7), svolta da solo in aria, va sul palo e passa a 0,09 u dall'osso del piede del portiere, già a terra oltre il palo.
- «Intercettato» e «murato»: il pallone rimbalza in aria a 2-4 u da chi calcia, senza nessuno accanto.
- «Fuori»: il pallone cade in area e resta in campo (x 42,8; linea 48,6).
- Punizione centrale (gi13, gi51): tolta la barriera, 0 avversari di movimento fra il pallone e la porta.

## Causa
13 azioni di punizione con premio assist (cross alto, cross basso, giocata corta) sceglievano il tipo di fallimento con gli esiti del tiro (`src/15`). Nel 3D il taglio del tiro murato valeva anche per loro. I posti in area del giro 1272 valevano solo per le punizioni larghe.

## Correzione
- 1861: `src/15`, esiti da cross o da passaggio. Il palo, la parata e il tiro fuori non escono più. `src/12`: respinge il difensore più vicino al punto di caduta, mai la barriera; il pallone lungo esce dal fondo; il portiere si tuffa solo sull'angolo. Rosso `__CPM_NO_G1861`.
- 1862: `src/12`, `_pun1272` copre anche le punizioni centrali: sei avversari e i nostri ai lati della barriera, corridoio del tiro libero. Rosso `__CPM_NO_G1862`.
- Se l'azione riesce o fallisce si decide prima, e non cambia: cambia solo come fallisce.

## Controlli
- `consegna-1861` (nuovo, riga `src/12` della mappa): verde 5 prove su 5, rosso 5 su 5.
- Verdi: `punizione-1272` (braccio verde), `barriera-salta-1760`, `portiere-punizione-1765`, `punizione-746`, `mappa-unica`, `test:logic`.
- `barriera-375`: rosso su gi15 con altri due controlli in parallelo (pallone non ancora al suo posto), verde rifatto da solo.
- Controllo completo: PASS, impronta 00001505, 0 failure (14 categorie, 191 scene).
- **Video:** `/mnt/project-files/giri/giro1861/prima-dopo.mp4`.

## Non coperto
Partita vera, telefono vero. Il tiro al volo gi55 segnalato da `camera-241`: misurato sulle ossa, il pallone passa a 1,05 u dalla testa del portiere; quel controllo misura la distanza dalla radice del corpo. Non corretto.
