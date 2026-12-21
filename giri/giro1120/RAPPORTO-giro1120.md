# Giro 1120 · PO-1351 (provvisorio) · parate «centralissime» negli highlight 3D — piu' tuffi, meno palloni addosso

Seguito del giro 1118 (richiesta PO 21/12 «i tiri sbagliati sono davvero sbilenchi o centralissimi», negli highlight 3D).
Scelta consigliata sulla scheda «Sì, metà parate in tuffo» (lavoro avviato in attesa della risposta, come da regola del backlog).

## Causa (misurata)
- Il portiere si tuffa solo se la frase dell'esito lo dice (`_tuffoTesto23`, giri 23/410); senza, la parata e' un riflesso col
  corpo e il pallone gli arriva addosso.
- Il pool `_MISS_TX.saved` aveva 1 frase di tuffo su 4, e in partita la scelta (`_seedOvl % n`) non ne pescava nessuna:
  0 frasi di tuffo su 7 parate registrate (sonda _p1348 con le frasi, semi 33/7/91).

## Correzione (rosso `__CPM_NO_G1351`)
- src/05: due frasi di tuffo in piu' («Tuffo del portiere: la toglie dall'angolo.», «Il portiere in volo la devia con la punta
  delle dita.») → 3 su 6.
- src/15: la frase della parata si sceglie con `hashStr("parata1351|"+_seedOvl)` (stesso seme, rimescolato). Il giro 410 porta poi il
  pallone a 2,6 u dal portiere, dal lato del tiro, dentro lo specchio.

## Misura in partite vere (12 partite, s5/s12 × semi 33, 7, 91, 2021, 5, 12, stessa sonda prima e dopo)
| | prima | dopo |
|---|---|---|
| frasi di tuffo | 0 su 7 (campione 3 partite) | 5 su 11 |
| tuffi del portiere nel 3D | 4 su 12 | 8 su 12 |
| pallone entro 1 m dal portiere fermo | 5 su 12 | 2 su 12 |
| distanza mediana dal portiere fermo | 1,77 m | 2,22 m |
| parate fuori dallo specchio | 0 | 0 |
| tiri murati all'indietro (giro 1118) | — | 0 su 9 |

## Guardiano `npm run parate-1351` (riga src/05-09 della MAPPA)
VERDE: 3 frasi di tuffo su 6 · ROSSO (`__CPM_NO_G1351`): 1 su 4 → il difetto si vede. test:logic 51/51, check-src ok, mappa-unica verde.
