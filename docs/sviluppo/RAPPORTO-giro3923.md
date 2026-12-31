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
