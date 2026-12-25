# Giro 2092 / PO-2319: in partita il cartellino si dice una volta sola

Richiesta di Antonio, 25/12 12:54: «le schermate del gioco, sia 2D, 3D, schermate grafiche, bisogna evitare informazioni ridondanti, inutili e fuori contesto.» Dal coordinatore la parte in partita; il censimento delle altre schermate lo fa il thread «Togliere le informazioni ridondanti dalle schermate» (avvisato: questo thread prende la grafica TV in partita, giri 2092-2096).

## Partita intera guardata
save-1540, 384x758, pilota automatico, 54 foto dall'ingresso al dopo partita (ogni ~4 s) con il testo a schermo.
- Doppione vero: ammonizione detta due volte nello stesso momento. La linguetta TV del giro 1987 («TOPAL · AMMONITO · 12'») e la coda della riga di cronaca del giro 1390 («... punizione. 🟨 Giallo per Topal (IOV).»).
- Visto ma non cambiato: la scelta del mister all'82' restava aperta fino al 92' sopra il campo. Succede solo col pilota automatico del banco (`__CPM_AUTOPLAY_ON` senza `__CPM_SCFREEZE_TEST`); nel gioco vero la partita si ferma sulla scelta (7.682) e la scelta scade dopo venti secondi.
- Il resto (barra, fascia dell'intervallo, fischio finale, linguetta del gol col commento) non ripete dati a schermo nello stesso momento.

## Cosa cambia (src/15)
- La riga del fallo non aggiunge piu' «🟨 Giallo per X»: lo dice la linguetta, lanciata dalla stessa riga. Sul rosso resta solo «🟥 <squadra> in dieci.», che la linguetta non dice. Con la linguetta spenta (`__CPM_NO_G1987`) la coda torna com'era. Rosso `__CPM_NO_G2092`.
- Testimoni solo-banco: `__CPM_SV2092` (linguette, sotto `__CPM_REC`), `__CPM_CARTE2092` (righe che raccontano un cartellino, sotto `__CPM_TXT487`).

## Guardiani
- cronaca-1390: la linguetta conta come racconto del giallo; parte E nuova: nessuna riga con «Giallo per» e almeno una linguetta; rosso 2092 = la coda torna. Verde: A 7/8, B 7 (da sole 0), C 0, E 0 righe e 7 linguette, rosso 2092 3 righe, D rosso 0.
- sovra-1987: le righe di cartellino si contano anche dal testimone (il giallo non ha piu' 🟨 nella riga). Verde e rosso.
- Verdi anche: griglia-mobile, design-system, test:logic, save-compat, mappa-unica. Non girati: gate completo, partita-vera.
