# Giri 1427-1428 (PO-1654/1655) — articolo davanti ai nomi di club, eroe di un'altra nazione

Seguito del giro 1426, via libera del coordinatore 23/12 03:03.

## 1427 — articolo davanti a tutti i nomi di club
Il giro 1426 aveva portato `artClub1426` al giornale locale e alle notizie di classifica. Restavano 58 frasi con l'articolo
scritto a mano davanti a un nome di club («il ${...n}», «al "+x.club», «col ${p.club.n}», «Capitano del ${_cn}»…) in src/06,
08, 10, 16, 17, 18: con i 232 club «FC …» escono giuste, con «AT Manzanares» davano «il AT Manzanares», «al AT», «del AT»; con
una nazionale (cammini e cessioni dopo un torneo) «il Italia». Ora passano tutte da `artClub1426` (con «col» come prima per
«con il»), con `cap1426` a inizio frase. Esclusi i nomi dei derby. Rosso `__CPM_NO_G1426` (stesso interruttore).

## 1428 — controllo anche con un eroe di un'altra nazione
`lingua-1426` gioca ora due carriere di una stagione: attaccante italiano al FC Bologna e attaccante argentino all'AT
Manzanares (Liga Iberica). Esclusi dalle regole i testi di src/11 (codice delle ombreggiature 3D, non testo).
Esito: verde 0 errori (22.233 testi dall'enumerazione, 4.110 testi composti, 4.295 righe a schermo); rosso 294.
Anche: test:logic 81/81, save-compat PASS.
