# Giro 2485 · PO-2712 — di cosa è fatto il velo d'ingresso in partita (solo rapporto)

**Domanda (coordinatore 26/12 03:25):** sul banco il velo d'ingresso dura circa 17-19 s di mediana, uguale fra 722 e 727. Misurare di
cosa è fatto (teste, maglie, stadio, compilazione) e togliere o anticipare la parte più grossa, a qualità visiva identica, bracci alternati.

**Esito: nessuna parte da togliere o anticipare a immagine identica. Il gioco non cambia.** Due tentativi misurati e scartati (sotto).

## Come si è misurato
`prova-sito.mjs` copiato in una sonda (fuori dal repo), stessa build del sito (dist-web 7.999.727), telefono 412x816, rete 2000 KB/s,
CPU x2, tocco «Ingresso in campo» appena aperte le formazioni. Aggiunti: profilo CPU dal tocco di Gioca, registro dei pezzi
`__CPM_W720`, passi `__CPM_T714`, tempi dei file nel tubo, episodi del velo con l'ora vera.

⚠️ **Il percorso conta.** `prova-sito` gira sotto `?cpmtest=1` senza `__CPM_COMEVERO703`: lì le pose «a terra» delle clip si misurano
due volte e non si salvano (solo banco). Col percorso del telefono (`COMEVERO`) il velo è 20-29 s sul banco (9 corse), senza 17-22 s:
la prova del sito misura un percorso un po' diverso da quello del telefono, ma l'ordine delle parti è lo stesso.

## Di cosa è fatto (percorso del telefono, tocco subito; 6 corse dei bracci di controllo e prova)
| parte | durata sotto il velo | che cos'è |
|---|---|---|
| **prova del primo fotogramma** | **12-15 s** | 67 programmi grafici (82-87 rappresentanti) disegnati su un bersaglio 4x4; il filo principale aspetta la scheda grafica a ogni fetta |
| corpi della formazione | 3,3-3,7 s | kit (calzettoni 0,3, scritte 0,2, maglie), gesti (1,0-1,4 s) |
| panchina | 1,9-2,5 s | vestiti (1,1 s), mani, gambali |
| compilazione | 1,1-1,6 s | `renderer.compile` a fette |
| trame | 0,2-0,3 s | |

- Prima del tocco c'era solo lo stadio (montaggio ~2,6 s) e i gesti del 2167: col tocco subito i corpi partono **dopo** il tocco, perché
  i modelli finiscono di arrivare dalla rete 3-6 s dopo Gioca e i corpi aspettano i volti fino a 4 s (`voltiPronti225(4000)`).
- La prova è la parte più grossa, ed è **attesa della scheda grafica simulata** (SwiftShader compila i programmi sul processore): il
  tempo sul filo del disegno vero è 0,4 s in tutto, il resto è attesa. **Sul telefono non è confermato**: lì i programmi li compila il
  driver, e il banco non dice quanto.
- Un giocatore che legge le formazioni copre il velo con la lettura (misura del giro 1639: con 30 s di formazioni il velo è 0,4 s).

## Tentativi scartati (bracci alternati)
1. **Lo stadio si prova mentre i corpi aspettano** (prova e compilazione dello stadio subito, poi solo i corpi). 2 corse per braccio:
   velo 27,2 / 22,7 s contro 22,2 s, **programmi 71 contro 67** (4 ricompilati: le luci cambiano coi corpi) e i corpi partono 2-4 s
   più tardi, perché col tocco subito non c'è un'attesa da riempire. Tolto.
2. **La prova disegna un solo triangolo per oggetto** (stessi programmi, niente lavoro dei vertici; per la folla una sola istanza).
   3 corse per braccio: prova 11,7 · 14,9 · 13,0 s contro 12,2 · 14,1 · 15,3 s, velo 20,5 · 25,2 · 23,1 contro 21,3 · 24,7 · 29,2 s:
   dentro il rumore. La prova costa la **compilazione**, non il disegno. Tolto.

## Cosa resta possibile (da decidere, non fatto)
- Meno programmi = meno attesa, ma vuol dire unire materiali, quindi cambiare l'immagine: fuori dalla consegna.
- Preparare la scena nascosta già nella Home (prima di Gioca): costa memoria in Home (una scena intera) e lavoro buttato se la partita
  si simula; da misurare solo se il coordinatore lo vuole.

Nessun guardiano: nessun codice cambiato. Sonde in `/tmp/sonde` (`_velo2485-finale.mjs`, `vprof.py`, `vsub.py`, `vleaf.py`, `vcmp.py`).
