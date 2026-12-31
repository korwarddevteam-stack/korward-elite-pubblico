# Giro 3923 · PO-4150 — tre controlli rossi: memoria-275, salto-scena-758, avvio-233 (parte 1)

Richiesta (coordinatore, 31/12): stabilire se sono difetti del gioco o prove sbagliate. Base 7.999.830. In tutti e tre i casi sbagliava la prova; il gioco non cambia.

## memoria-275: la scena 3D fra una partita e l'altra si libera
Misurato sulla 830, spazzatura raccolta a forza, agganci di collaudo tolti: corpi animati 872 alla prima partita e 872 alla seconda, renderer 2 e 2, cache delle maglie 13 e 13, memoria 235 e 250 MB.
Il controllo pretendeva una scena sola; ora all'avvio della prima ce ne sono gia' 3 (la partita e due piccole di preparazione). Si contano contro la prima partita, come memoria-938 dal giro 3476.
La correzione e' del thread «Correggere gli ultimi difetti del backlog». Braccio rosso nuovo `memoria-275:rosso2482` (`__CPM_NO_G2482`): 4 scene, renderer 2 e 3, corpi 872 e 1685, 340 MB.
`memoria-275:rosso276` e `:rossogl` non riproducono piu' secondo quel thread; non li ho rifatti e non li ho tolti.

## salto-scena-758: nessun salto visibile, prova cieca
Registro della corsa 52848774634: SCOPERTI 0, un solo ri-taglio visto in 8 scene, la prova ne chiede due e usciva «cieca» (uscita 2). Sul banco: verde 0 scoperti su 6, rosso 3 su 9.
Il ritardo che si giudica capita da solo di rado sul server lento. Ora la prova lo provoca (`__CPM_PROV758`, solo sotto cpmtest): il commit di staging si vede 220 ms dopo l'apertura e il pallone resta dov'era.
Gira con `__CPM_NO_G1231`, cosi' a coprire e' solo la regola del 758. Soglie invariate. Banco, 4 scene: verde 6 ri-tagli e 6 scatti, 0 scoperti; rosso `CPM_NO_G758=1` 6 ri-tagli, 5 scoperti (0,9-29,8 u a nero 0).

## avvio-233 parte 1: 3,80 MB sul filo contro 3,50
Composizione: pagina 0,02 + librerie 0,21 + primo file 0,95 + caratteri e icona = 1,38 MB, che il menu aspetta; 2,42 MB sono il secondo file (partita e scene), che arriva a menu gia' aperto.
Alleggerire, provato: accorciare i nomi col compattatore toglie il 2-3 % (app2 2.518 -> 2.459 KB), togliere i nomi degli agganci l'1,6 %. Non vale il rischio nei giorni di stabilizzazione.
Non chiedere il secondo file prima del menu sposterebbe l'attesa sul primo ingresso in carriera: scartato.
Il tetto e' ora in due: 1,60 MB per cio' che il menu aspetta (prima nessuno lo sorvegliava) e 4,20 in tutto.

## Aggiunta: memoria-2483 parte A (scena viva dopo beni.casamare e vita.matrimonio)

- Misura: istantanea della memoria a scena chiusa. L'unica via dalla radice alla scena è `window.__CPM_PALCO_DBG` (Palco2570, src/16), un appiglio scritto solo sotto `cpmtest`. Nel gioco dei giocatori non esiste: nessuna perdita per loro.
- Correzione: alla chiusura il palco stacca il proprio appiglio.
- Dopo: parte A verde, 0 scene vive a ogni chiusura, il secondo giro di scene aggiunge 3 MB (tetto 20). Prima restava 1 scena.
- Catena del giro sul commit 92a008b41 (prima di questa riga): 20/20 verdi (memoria-275, salto-scena-758, salto-scena-1231 e 17 sentinelle). Dopo questa riga rifatte solo memoria-2483 parte A e passeggio-3819.
- passeggio-3819 parte A è rossa in modo identico con e senza questa riga: «borsoni posati, contro un piede» 3 %, «ritiro arrivo» NO. Non viene da questo giro, non corretta qui.
- avvio-233 parte 1, braccio rosso: cade (33,12 MB attesi dal menu contro 1,60).
- memoria-2483 braccio rosso (__CPM_NO_G2482): cade ancora (scene vive 1 dopo le chiusure).
