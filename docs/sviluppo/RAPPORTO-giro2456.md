# Giro 2456 (PO-2683) · Ogni settimana ha il suo titolo, preso da un fatto vero

Voce del coordinatore (25/12). DECISIONI.md: nessuna decisione contraria trovata.

## Misura (misura-2456, 3 carriere × 3 stagioni da professionista, 351 settimane)
- 244 delle 268 settimane di solo campionato non avevano in Home nemmeno una riga soltanto loro (nomi e numeri tolti, scelte in sospeso comprese). Sotto «Vivi la settimana» c'era sempre «allenamento, eventi e crescita».
- Le soste portavano tutte «Settimana di lavoro», quelle di campionato nessun titolo.

## Che cosa cambia
- Il titolo della settimana sta sotto «Vivi la settimana» e sulla riga «La tua settimana»; aperta, una o due frasi. Fatti usati: gara d'andata e gol dell'eroe, ex squadra, distacchi in classifica, serie e risultati larghi, gol dell'anno scorso, quattro soste distinte, giro di boa, ultime giornate, infortunio, Nazionale, Europa.
- Nella stessa stagione un titolo non torna (`sett2456`, campo additivo, nessun cambio di SAVE_VERSION). Eccezioni volute: infortuni della stessa durata e ritorni con la stessa Nazionale.
- Derby e finali tengono il loro titolo. Primavera, svincolato e Coppa senza campionato restano come prima.
- `weekTheme` non cambia: ne dipendono morale ed eventi. Nessuna finestra, fermata, effetto o probabilita' nuova.

## Controlli
`npm run titoli-2456` verde e rosso (`__CPM_NO_G2456`): in una stagione di prova ogni settimana ha un titolo e sono tutti diversi o quasi (soglia 85 %); letto a 360 col testo al 130 %, 384 e 412. Altri verdi: vedi il messaggio al treno. Non girati: gate 14/14, partita-vera, sentinelle.
