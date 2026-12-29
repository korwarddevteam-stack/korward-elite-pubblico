# Giro 3508 · PO-3735 — due controlli rossi: punizione fuori di poco, atterraggio dopo un tiro sbagliato

Nessun cambiamento visibile nel gioco: in entrambi i casi sbagliava la prova.

| Controllo | Perché era rosso | Cosa è cambiato | Esito sul banco |
|---|---|---|---|
| punizione-fuori-62 | aspettava 3,5 s veri; con la rincorsa del giro 3211 sul banco lento l'esito arrivava dopo: 0 punizioni giudicate su 16 | due punizioni col pulsante vero ed esito fuori imposto, a tempo di scena | verde: portiere 0,72 e 1,36 u verso il pallone; rosso: 0,00 e 0,00 |
| atterra-1857 | la delusione ora parte dopo la fine del calcio: il caso non capitava più in nessuna scena provata (calo massimo 0,07 u anche col rosso) | gancio solo banco `__CPM_MISS1857` in src/12, uguale nei due bracci, che fa partire la delusione a un quarto del volo | verde: 0,05-0,07 u; rosso: 0,28, 0,21 e 0,18 u |

Il gancio vale solo sotto `?cpmtest=1`. Gate completo PASS 191/191, impronta 00001505, su questo src.

## Giro 3509 · PO-3736 — altri tre controlli rossi (solo prove)

| Controllo | Perché era rosso | Cosa è cambiato | Esito sul banco |
|---|---|---|---|
| campo-2695 | sul banco lento (400-600 ms a fotogramma) il tiro non arrivava nei 12 s dati | si aspetta fino a 40 s e la pagina disegna a metà definizione | verde: suoni entro 0,03 s dal pallone; rosso: 1,3-1,7 s prima |
| porta-1991 | la camera di prova (quota 26, lato 46) oggi sta dentro la tribuna rifatta | quota 22, lato 42: sempre oltre le camere vere (massimo misurato 14,7 e 39,9) | verde 0 punti sopra ai corpi; rosso 1364 |
| chiusura-665 | anche senza la corsa a chiudere un avversario arriva a 2,6-3,1 u: il rosso «oltre 3,5 u» non capita più | il rosso confronta le due corse sulla stessa scena (almeno 0,4 u di differenza, registro vuoto) | 1,87 u con la corsa, 3,09 u senza |

Visto e lasciato: dopo un tiro fuori da vicino l'eroe si gira e torna di 4 u verso il limite dell'area, poi mani sui fianchi: movimento voluto.

Ancora aperti: eroe-gambe-1029 (sul runner non arriva ai 60 s; il suo difetto non si riproduce più in cinque scene forzate) e corpi-657/corpi-1229 (il velo di gi110 è stato rifatto e non ha più la finta che la prova cerca: da dare a chi segue i dribbling).

Numeri liberi: 3510-3512 / PO-3737-3739.
