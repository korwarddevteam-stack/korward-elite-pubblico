# Giro 1237 · PO-1464 — «20 secondi per avviare una partita» (pezzo 1)

Antonio 22/12 08:20: «è inaccettabile che per avviare una partita ci vogliono 20 secondi».

## Misura (banco v2 412x915, corpi accesi, percorso vero con __CPM_COMEVERO703 + __CPM_WALKTEST74, processore x2)
Gioca → formazioni → «Ingresso in campo» subito: l'attesa «Si entra in campo» (data-cpm attesa703) resta a schermo
**14,6-17,6 s** alla prima partita, ~11 s dalla seconda. Lavoro del filo principale nell'attesa (profilo CPU, seconda partita):
teste (_cuoci470g via _msg534) 4,3-6,4 s · prova dei programmi (_provaA720b, quasi tutta readPixels) 3,3 s · formazione 1,0-2,4 s
(_mkGestures 1,4 s) · panchina 0,6-1,0 s · e il ciclo della scena che disegnava.

## Difetto
Sotto l'attesa (fondo opaco al 97 %) il ciclo di `ThreeMatchView` disegnava a schermo l'ingresso fermo al tunnel:
**5.121-6.063 chiamate di disegno** in una partita (contate su drawElements/drawArrays verso lo schermo), lavoro speso per un
fotogramma che nessuno vede e in concorrenza con la preparazione che l'attesa aspetta.

## Correzione (src/12)
`_sotto1237()`: da quando l'attesa e' disegnata (`__CPM_ATT703V.disegnata`) a quando il gioco la toglie (`tolta`) il ciclo aggiorna
la scena ma non chiama `renderer.render`. La prova `_provaA720b` disegna sul suo bersaglio 4x4 come prima. Rosso `__CPM_NO_G1237`.

## Risultato (banco, CPU x2)
| | attesa | disegni sotto l'attesa |
|---|---|---|
| prima (rosso) | 14,6 · 17,1 · 17,6 · 18,7 s | 5.439-6.063 |
| dopo (verde) | 10,0 · 10,1 · 12,4 · 14,2 · 15,2 s | 0 |

Il tempo varia molto fra giri (scheda grafica software): si stampa, non si giudica. Sul telefono il guadagno sara' diverso: si
risparmia il giro di disegno di three su ~2.500 oggetti e il lavoro della scheda grafica a ogni fotogramma dell'attesa.

## Guardiano
`npm run avvio-1237` (riga src/12|src/13 della MAPPA): verde = 0 disegni sotto l'attesa, attesa tolta, ingresso disegnato nei 5 s
dopo (>0: il blocco non resta acceso), nessun errore; rosso = disegni sotto l'attesa > 0. Misurato: verde 0 / dopo 6.152; rosso 5.457.

Altri: avvio-703, attesa-1200, caricamento-1201, test:logic verdi; avvio-1200 braccio verde PASS (4,3/3,1/3,2 s), il rosso dura
139 s per costruzione e ha sforato il mio tetto di 10 minuti. mappa-unica verde.
**avvio-714 ROSSO anche sulla base (HEAD senza questa modifica)**: «P1 scena non preparata prima del clic» (e BACK). Non causato da
questo giro; e' proprio il punto che decide i secondi di Antonio (se la scena non si prepara sulle formazioni, l'attesa paga tutto):
e' il prossimo pezzo.

## Restano
Teste (4-6 s), gesti dei corpi (1,4 s), prova dei programmi (3 s): pezzi successivi, uno per volta, ognuno col suo guardiano.
