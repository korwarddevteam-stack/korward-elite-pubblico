# Giro 2596 · PO-2823 — La regia regge tutte le scene nate il 25/12

Richiesta (coordinatore, 25/12, sulla frase di Antonio «deve essere una sorpresa continua»): unire in una copia di prova i rami consegnati e simulare cinque stagioni, club piccolo e grande.

## Misura
Il robot non è riuscito ad assumere lo staff dal tasto: di quelle scene se ne sono viste solo due.
Copia di prova: 19 rami del 25/12 più questo. Sonda `CPM_VITA=1 node misura-2593.mjs 5 <0|1> 1`: il robot accetta gli inviti del presidente, compra, investe. Un seme per club, prima = main 713. Le partite sono simulate: le scene dentro la partita (curva) non sono contate.

| | piccolo prima | piccolo dopo | grande prima | grande dopo |
|---|---|---|---|---|
| scene 3D in 5 stagioni | 16 | 20 | 13 | 18 |
| finestre e scene per settimana (sett. 1-38) | 0,96 | 0,85 | 0,80 | 0,84 |
| settimane con 4 o più (1-38) | 0 | 1 | 0 | 0 |
| settimane senza niente a schermo | 35 | 42 | 46 | 45 |
| errori | 0 | 0 | 0 | 0 |

Ripetuta dopo le correzioni sotto: 16 scene e 40 settimane vuote (piccolo), 17 e 40 (grande), 0 errori. Fra una corsa e l'altra i numeri si spostano da soli di qualche scena e di 5-7 settimane vuote: un seme non basta a dire «di più» o «di meno» sulle settimane vuote, e gli eventi settimanali restano 109-118 in ogni braccio.

Il ritmo resta quello di prima. Le settimane vuote NON sono calate. Eventi settimanali ripetuti: nessuno col club piccolo, uno (due volte) col grande.

## Difetti trovati e corretti (rosso `__CPM_NO_G2596`)
1. Autografi e infermeria si aprivano insieme (gara di 400 ms): resta l'infermeria, gli autografi tornano dopo.
2. Una scena in coda dalla fine della stagione si apriva alla settimana 1, addosso al galà e all'apertura: ora la coda tace nelle settimane 37-39 e 1-2.
3. Firma, ritiro e presentazione non stavano nel registro: ora sì, come obbligate (id `firma1019.<tipo>`, `ritiro`, `presentazione`). Il galà resta fuori: dalla 37 le scene di colore tacciono già.
4. Via le etichette «Un momento raro», «Una prima volta», «Un ricordo che torna» (richiesta del giro 2642): restano le icone.
5. La sonda aspettava un tempo fisso e perdeva finestre a macchina carica: ora aspetta la finestra e legge la verifica trimestrale dallo stato.

Usano già il registro: vita, beni, staff, investimenti, presidente, curva, arrivo, spogliatoio, impegni, infermeria, autografi, eventi rari, prime volte, ricordi.

## Controlli
Guardiano nuovo `npm run regia-2596` (verde e rosso), nelle righe src/03 e src/18 della MAPPA. Verdi: regia-2596, regia-2593, prime-2595, rari-2594, storia-2631, scelte-2569, momenti-2457, memoria-2393, mappa-unica, test:logic, save-compat, eta-352, design-system, infermeria-1018, autografi-883, firma-1019, ritiro-971, presentazione-1313. Non girati: gate completo, partita-vera, career-critical, telefono vero.
