# Giro 2655 · PO-2882 — La guida alla prima partita

Richiesta del PO (25/12): «Il wizard alla prima partita deve essere super utile e comprensibile».

## Cosa cambia per il giocatore
Al primo provino una guida di 12 passi accompagna la partita vera. Ogni passo esce quando serve, illumina la cosa di cui parla, usa al massimo due frasi
e tiene fermo il tempo. Nei passi «tocca» si va avanti toccando il comando vero; negli altri con «Ho capito». Un tocco fuori non fa niente.
1 inizio · 2 numero · 3 rischio · 4 prima giocata · 5 esito e voto · 6 tempo · 7 energia · 8 voto finale · 9 dopo la partita · 10 frecce · 11 «Scegli» ·
12 fiducia del mister (in Home, dopo la prima partita ufficiale). L'ordine segue quello che succede in campo: le frecce escono alla prima scena che le ha.
- Partita intera: si illumina il puntino del giocatore sul campo 2D. Solo momenti salienti: si spiega che la partita corre veloce.
- «Salta la guida» in ogni passo; «Rivedi la guida» nella pausa della partita e nell'ingranaggio della Home.
- La vecchia nuvoletta «Come si gioca» (giro 929) non esce piu' quando c'e' la guida; «Hai poco tempo?» aspetta la settimana dopo la lezione in Home.

## Dove sta
`src/11` (LEZIONI2655, useGuida2655, Guida2655) · `src/15` (pausa `pausaT`, puntino `__eroe2655`, attributi `data-g2655`) · `src/17` (provini) · `src/18` (Home, ingranaggio).
Stato in `localStorage` `cpm-guida2655`: nessun campo nuovo nel salvataggio. Le carriere gia' in corso non la vedono da sole. Rosso `__CPM_NO_G2655`.
Sotto `?cpmtest=1` e' spenta, salvo `__CPM_GUIDA2655`.
Chi aggiunge una lezione: una riga in LEZIONI2655 e l'id fra quelle «pronte» della schermata; `ctx` = riga o scheda che il fumetto non deve coprire.

## Prove
- `npm run guida-2655` (tocchi veri, senza cpmtest): verde e rosso. Tutti i passi una volta sola, tempo fermo per 5, 18 e 7 secondi, salta e rivedi.
- 384x758, 360x640 col testo grande, partita intera e momenti salienti; sguardo da PC a 1280x800 (li' il numero di bravura non c'e' e il passo si salta).
- `primi-minuti-2653` adattato alla guida nuova: verde e rosso.
- Altri: vedi messaggio al treno.

## Prove lunghe su GitHub (richieste per la Home)
- memoria-275: rosso qui e rosso uguale su main (scene 2, corpi animati 1070 -> 2081). Non viene da questo ramo.
- flussi-115: rosso anche su main. Qui i vuoti di `post-1`/`post-3` sono spariti (corretti dal giro 2653); restava il controllo da PC che prendeva
  l'altoparlante (giro 427) al posto della colonna dei riquadri: sonda corretta.

## Difetto trovato e corretto nella Home
A 375x667 la conferma di «Vai al prossimo momento» si apriva col tasto rosso coperto dalla barra in basso (l'ha detto `tocco-213`, scena «Vai (conferma
corsa)»). Ora la conferma si porta in vista quando si apre (`src/18`, effetto [giro 2655], rosso `__CPM_NO_G2655`). `misura-213` aspetta 1,3 s prima di
premere: un tasto comparso sotto il dito non prende il tocco per 0,8 s, apposta (giro 1935).
