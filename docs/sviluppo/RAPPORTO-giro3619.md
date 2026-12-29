# Giri 3619 e 3620: firma e avanzamento senza pagina ferma (PO-3846, PO-3847)

Richiesta di Antonio, 28/12: «cerca di ottimizzare le prestazioni il più possibile! spingi spingi spingi!»

## Come sono usciti
Una carriera giocata da sola (sonda `robot-fermi-3575.mjs`, CPU x4), elencando i blocchi della pagina sopra i 150 ms. Fuori dalle scene 3D:
1. 4,6 s fermi toccando «Accetta» appena compare l'offerta di un club della stessa lega: il giro 3477 prepara le giornate mentre leggi, ma chi
   firma subito non gliene lascia il tempo e quelle mancanti si giocavano tutte dentro il tocco.
2. 0,3-0,6 s fermi quando la settimana avanza con una gara non giocata (infortunato): la partita del motore girava dentro l'avanzamento.

## Che cosa cambia
- 3619: il tasto «Accetta» mostra subito l'attesa, le giornate si finiscono a pezzi da 28 ms e la firma parte appena sono pronte. Secondo tocco
  ignorato, offerta chiusa nel frattempo = nessuna firma. Il tempo totale resta circa lo stesso: quello che sparisce e' la pagina ferma.
- 3620: la gara non giocata si gioca prima dell'avanzamento, a pezzi, con lo strumento della Simula (giro 1520). Preparazione e avanzamento
  chiamano il motore con le stesse due funzioni (`_simNaz3620`, `_simClub3620`), quindi con gli stessi dati.

## Misure (guardiano `attesa-3619`, CPU x4)
| | prima | dopo |
|---|---|---|
| blocco piu' lungo alla firma immediata | 3272-3464 ms | 52-61 ms |
| partite intere dentro l'avanzamento | 1 | 0 |

Calendario e classifica uguali nei due bracci. Sul banco il blocco dell'avanzamento e' gia' piccolo (88-96 contro 72-81 ms): i 341-574 ms sono
quelli visti nella carriera giocata da sola, non rimisurati qui. Telefono vero non misurato.

## Rossi
`__CPM_NO_G3619`, `__CPM_NO_G3620`. Sotto `?cpmtest=1` i due comportamenti sono spenti salvo `__CPM_SI3619` / `__CPM_SI1520`.

## Fuori ambito
- Gare in piu' della stessa settimana (ramo «extra» di `doAdvanceWeek`): restano dentro l'aggiornamento.
- Recupero delle giornate mancanti all'apertura di un salvataggio (`_recupera1418g`): una partita per volta, 140-340 ms l'una, capita una volta sola.
- Blocchi di 2-3 s all'apertura delle scene 3D: di altri lavori.

Catena `giro` sopra la 799: 21 passi su 21 verdi. Gate completo da 191 scene non girato qui.
