# Giro 3466 · PO-3693 — la serata dei premi si apre subito

La sala e i due presentatori cominciavano a prepararsi al tocco su «Chiudi la stagione». Ora si montano di nascosto nella Home a campionato finito (o a ultima gara giocata), con la macchina del giro 3441 (chiave `gala`). Se non sei sul podio la sala resta pronta per «La notte dei premi» della sintesi.

Misure (carriera vera a fine stagione, processore 2 volte piu' lento, scheda grafica simulata; telefono vero non misurato), dal tocco ai due presentatori in luce:

| | secondi |
|---|---|
| prima (793 online, con l'errore del giro 3467) | 13,1 |
| solo con la correzione 3467 (`__CPM_NO_G3466`) | 7,4 |
| con la preparazione | 0,1 |
| toccando 2 s dopo l'arrivo in Home (preparazione non partita) | 6,4 |

Mentre si prepara la Home si ferma al massimo 0,46 s in un colpo; pronta dopo circa 6 s.

Guardiano `pronta-3466` (e `:rosso`), righe src/16 e src/18. Verdi: stagione-2992, gala-1029, gala-1175, gala-1757, gala-2246, gala-presentatori-516, mappa-unica. Non girata la mappa intera.
