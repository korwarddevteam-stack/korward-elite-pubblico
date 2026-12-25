# Giro 2464 · PO-2691 — la chiusura del torneo della Nazionale

Prima la fine di un Europeo o di un Mondiale giocato era un avviso in alto e la Home (la premiazione in campo c'era solo per la finale vinta). Ora, alla fine vera della gara (non simulata), si apre una scena di chiusura a schermo intero, saltabile:
1. **fine**: «Campioni del mondo / d'Europa» con coppa e coriandoli, «Finale persa» con la medaglia d'argento, oppure «Fuori ai quarti / ai gironi» con la bandiera;
2. **cammino**: tutte le gare dal girone all'ultima, sconfitte in rosso (dopo un'uscita ai gironi le tre gare del girone);
3. **numeri**: gare, gol e voto medio del torneo + la frase del CT;
4. **tifosi**: messaggio della famiglia (col nome vero del padre) e della curva; «Torna al club» riporta alla Home, poi l'intervista se c'era.
Un turno vinto prima della finale non apre niente: il torneo continua.

## Memoria
Alla chiusura l'orologio della scena si ferma (il guardiano controlla che non scriva più dopo la chiusura) e lo stato `festa848` torna a null.

## Prove
- `npm run chiusura-2464` (nuovo, 384×758): verde G finale vinta, H finale persa, I fuori ai quarti, J fuori ai gironi, K quarti vinti senza scena; rosso `__CPM_NO_G2464` su G cade. Gancio solo collaudo `__CPM_CAREER.fine2464`.
- Stessa catena del giro 2463 (verde). Foto: `chiusura-2464-momenti.jpg`.
- Non girati: gate completo, partita-vera.

## Limiti
Una nazione senza bandiera in `NAT_DATA` (es. Scozia nella prova) mostra la bandiera bianca.
