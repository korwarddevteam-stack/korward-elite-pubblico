# Giro 1212 (PO-1438) — festa-537: i semi del big match non davano più una vittoria

## Rimisura sulla 7.999.531
- Il braccio verde e il primo braccio rosso sono a posto.
- Il secondo braccio rosso (`__CPM_NO_G733`, «la festa ignora il peso del big match») era NON GIUDICATO: «nessun big match vinto senza prestazione super nei semi b:9, b:14, b:1-b:8». Dieci partite: 0 vinte, solo pari e sconfitte. È lo stesso rosso del treno 17-18/12.

## Causa: è il controllo
L'esito di un seme cambia quando cambia il motore. Era già successo dopo la 7.999.278 (giro 815, che aveva messo in testa b:9 e b:14), e adesso anche quei due non vincono più.

## Correzione (solo controllo)
Ho cercato con `CPM_CERCA=1`, semi b:15-b:26. Vinti senza prestazione super:

| Seme | Risultato | Gol | Assist | Voto |
|---|---|---|---|---|
| b:19 | 1-0 | 0 | 0 | 6,6 |
| b:23 | 3-0 | 0 | 1 | 6,7 |
| b:26 | 2-1 | 0 | 0 | 6,4 |

- I tre semi sono in testa a `SEMI_BIG`.
- b:19 e b:26 prendono il posto di b:9 e b:14 in `SEMI`.

b:26 non è del tutto ripetibile: in una corsa ha dato 2-2. Per questo ce ne sono tre.

## Misura: `npm run festa-537` completo
- VERDE: 5 partite, 2 vinte con festa (1 big match), 2 non vinte senza festa, 2 big match giudicati, 0 difetti, 0 non giudicate.
- ROSSO 537: 3 difetti visti su 3 partite.
- ROSSO BIG 733: 3 difetti visti su 3 partite («vinta con merito ma NESSUNA festa»).
- Esito: FESTA-537 VERDE.
